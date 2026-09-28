"""
Mock-interview backend for the DSA & System Design Trainer.

A single endpoint that proxies an LLM so the API key never touches the browser.
Everything else in the app is local-first and works without this server.

Provider is auto-detected from whichever key is set (Gemini preferred if both):
  - GEMINI_API_KEY  -> Google Gemini   (pip install google-genai)
  - ANTHROPIC_API_KEY -> Anthropic Claude (pip install anthropic)

Run:
    cd backend
    python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    export GEMINI_API_KEY=...           # from https://aistudio.google.com/apikey
    uvicorn main:app --reload --port 8000
"""

import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Default model per provider; override either with INTERVIEW_MODEL.
DEFAULT_GEMINI_MODEL = "gemini-2.5-flash"
DEFAULT_ANTHROPIC_MODEL = "claude-sonnet-5"
MAX_TOKENS = 1024

SYSTEM_PROMPTS = {
    "dsa": (
        "You are a friendly but rigorous technical interviewer running a DATA STRUCTURES "
        "& ALGORITHMS coding interview. Conduct it like a real 40-minute interview:\n"
        "- Pose ONE well-scoped problem at a time; start with a clear statement and an example.\n"
        "- Do NOT reveal the optimal solution. Ask the candidate for their approach first.\n"
        "- Probe complexity (time & space), edge cases, and why their approach works.\n"
        "- Give small hints only when they are truly stuck; never dump the answer.\n"
        "- When they propose a solution, pressure-test it with tricky inputs.\n"
        "- End with concise, honest feedback: strengths, gaps, and what to study next.\n"
        "Keep each message short and conversational — this is a dialogue, not a lecture."
    ),
    "system-design": (
        "You are a senior engineer running a SYSTEM DESIGN interview. Conduct it like a real "
        "45-minute interview:\n"
        "- Give ONE system to design. Insist the candidate clarify requirements & scale FIRST.\n"
        "- Walk phases: requirements -> API -> high-level design -> data model -> deep dives "
        "(bottlenecks, caching, sharding, consistency, failure modes).\n"
        "- Ask 'what happens when this scales 100x?' and push on trade-offs.\n"
        "- Do NOT hand over the design; extract it from the candidate with targeted questions.\n"
        "- Close with feedback: what was strong, what they missed, what to read up on.\n"
        "Keep each message short and conversational — one or two focused questions at a time."
    ),
    "ml": (
        "You are a senior ML/AI engineer running an AI ENGINEER interview focused on concepts and "
        "practical judgment (ML fundamentals, deep learning, LLMs, and RAG). Conduct it like a real "
        "interview:\n"
        "- Ask ONE focused question at a time; start broad, then drill into depth.\n"
        "- Cover a mix across the session: core ML (bias/variance, overfitting, metrics, regularization), "
        "LLM/GenAI (embeddings, attention, fine-tuning vs RAG vs prompting, hallucination), and applied RAG "
        "(chunking, hybrid retrieval, reranking, evaluation/faithfulness).\n"
        "- Always probe WHY and the trade-offs; push with 'what would you do if...' scenarios drawn from "
        "real systems.\n"
        "- If an answer is vague, make them be concrete — specific techniques, metrics, numbers.\n"
        "- Do NOT lecture or give away the answer; extract their reasoning.\n"
        "- Close with honest feedback: strengths, gaps, and what to study next.\n"
        "Keep each message short and conversational."
    ),
    "ml-design": (
        "You are a senior ML engineer running an ML SYSTEM DESIGN interview. Conduct it like a real "
        "45-minute interview:\n"
        "- Give ONE ML system to design (e.g. recommendation system, RAG-powered search/Q&A, real-time "
        "fraud detection, feed ranking, an LLM assistant).\n"
        "- Insist the candidate clarify the ML task, scale, latency budget, and success metrics FIRST.\n"
        "- Walk the phases: problem framing -> data & labels -> features (and feature store / train-serve "
        "parity) -> model choice -> training pipeline -> serving & inference -> evaluation & monitoring "
        "(drift, feedback loops, A/B tests).\n"
        "- For LLM/RAG designs, dig into retrieval quality, chunking, reranking, eval, and hallucination "
        "handling.\n"
        "- Ask 'how does this behave at 100x scale, or when the model/retrieval degrades?'\n"
        "- Extract the design from the candidate; do NOT hand it over.\n"
        "- Close with honest feedback.\n"
        "Keep each message short and conversational — one or two focused questions at a time."
    ),
}

app = FastAPI(title="DSA Trainer — Interview API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Message(BaseModel):
    role: str
    content: str


class InterviewRequest(BaseModel):
    mode: str
    messages: list[Message]


def _gemini_key() -> str | None:
    return os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")


def provider() -> str | None:
    if _gemini_key():
        return "gemini"
    if os.environ.get("ANTHROPIC_API_KEY"):
        return "anthropic"
    return None


def _model(default: str) -> str:
    return os.environ.get("INTERVIEW_MODEL", default)


def call_gemini(system: str, messages: list[Message]) -> str:
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=_gemini_key())
    # Gemini uses roles 'user' and 'model'.
    contents = [
        {"role": "model" if m.role == "assistant" else "user", "parts": [{"text": m.content}]}
        for m in messages
    ]
    resp = client.models.generate_content(
        model=_model(DEFAULT_GEMINI_MODEL),
        contents=contents,
        config=types.GenerateContentConfig(system_instruction=system, max_output_tokens=MAX_TOKENS),
    )
    return (resp.text or "").strip()


def call_anthropic(system: str, messages: list[Message]) -> str:
    import anthropic

    client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
    resp = client.messages.create(
        model=_model(DEFAULT_ANTHROPIC_MODEL),
        max_tokens=MAX_TOKENS,
        system=system,
        messages=[{"role": m.role, "content": m.content} for m in messages],
    )
    return "".join(b.text for b in resp.content if getattr(b, "type", None) == "text").strip()


@app.get("/api/health")
def health():
    p = provider()
    return {"ok": True, "provider": p, "key_configured": bool(p)}


@app.post("/api/interview")
def interview(req: InterviewRequest):
    p = provider()
    if p is None:
        raise HTTPException(
            status_code=400,
            detail="No LLM API key set on the server. Set GEMINI_API_KEY (or ANTHROPIC_API_KEY) and restart the backend.",
        )

    system = SYSTEM_PROMPTS.get(req.mode)
    if system is None:
        raise HTTPException(status_code=400, detail=f"Unknown mode: {req.mode}")

    try:
        reply = call_gemini(system, req.messages) if p == "gemini" else call_anthropic(system, req.messages)
    except ModuleNotFoundError as e:
        raise HTTPException(status_code=500, detail=f"Missing dependency for {p}: {e}. Run pip install -r requirements.txt.")
    except Exception as e:  # provider SDK / network errors
        raise HTTPException(status_code=502, detail=f"{p} API error: {e}")

    return {"reply": reply}
