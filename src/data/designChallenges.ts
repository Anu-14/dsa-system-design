export interface DesignChallenge {
  id: string
  title: string
  prompt: string
  checklist: string[]
}

/** Classic system-design prompts with a "did you cover this?" checklist. */
export const CHALLENGES: DesignChallenge[] = [
  {
    id: 'url-shortener',
    title: 'URL Shortener (TinyURL)',
    prompt: 'Design a service that turns long URLs into short ones and redirects them.',
    checklist: [
      'Estimate scale: reads ≫ writes (100:1+)',
      'Short-key generation: base62 counter vs hash',
      'Data store: KV store keyed by short code',
      'Redirect path: cache + 301/302 semantics',
      'Handle collisions & custom aliases',
      'Analytics on clicks (async via queue)',
    ],
  },
  {
    id: 'news-feed',
    title: 'Social Media Feed',
    prompt: 'Design a news feed like Twitter/Instagram home timeline.',
    checklist: [
      'Fan-out on write vs fan-out on read',
      'Handle celebrity (hot) users',
      'Feed cache per user',
      'Ranking / ordering strategy',
      'Pagination (cursor, not offset)',
      'Media stored in object store + CDN',
    ],
  },
  {
    id: 'chat',
    title: 'Chat / Messaging (WhatsApp)',
    prompt: 'Design a real-time 1:1 and group messaging system.',
    checklist: [
      'WebSocket / long-poll for realtime',
      'Delivery + read receipts',
      'Message ordering & storage',
      'Presence (online/offline)',
      'Offline delivery via queue/push',
      'Group fan-out',
    ],
  },
  {
    id: 'rate-limiter',
    title: 'Distributed Rate Limiter',
    prompt: 'Design an API rate limiter shared across many servers.',
    checklist: [
      'Algorithm: token bucket vs sliding window',
      'Centralized store (Redis) for counters',
      'Per-user / per-IP / per-endpoint keys',
      'Atomicity of check-and-increment',
      'Fail-open vs fail-closed on Redis outage',
      'Response headers (Retry-After, limits)',
    ],
  },
  {
    id: 'video-streaming',
    title: 'Video Streaming (YouTube/Netflix)',
    prompt: 'Design a service to upload, process, and stream video at scale.',
    checklist: [
      'Upload → transcoding pipeline (queue + workers)',
      'Adaptive bitrate (HLS/DASH) chunks',
      'CDN for delivery',
      'Metadata DB vs blob storage split',
      'Thumbnails & recommendations',
      'Read-heavy caching',
    ],
  },
  {
    id: 'ride-sharing',
    title: 'Ride Sharing (Uber)',
    prompt: 'Design matching of riders to nearby drivers in real time.',
    checklist: [
      'Geospatial index (geohash / quadtree)',
      'Driver location updates at high write rate',
      'Matching service',
      'Trip state machine',
      'Surge pricing (async)',
      'Notifications / ETA',
    ],
  },

  // ---------- ML / AI system design ----------
  {
    id: 'recommendation',
    title: 'ML · Recommendation System',
    prompt: 'Design a recommender (feed / video / products) for millions of users.',
    checklist: [
      'Candidate generation → ranking → re-ranking funnel',
      'Feature store (batch + real-time features)',
      'Embeddings + ANN retrieval for candidates',
      'Offline training pipeline vs online serving',
      'Cold-start (new users/items)',
      'Metrics: CTR, engagement, and offline NDCG/AUC',
      'Logging for training data + feedback loop',
    ],
  },
  {
    id: 'rag-search',
    title: 'ML · RAG / LLM-Powered Search',
    prompt: 'Design a retrieval-augmented Q&A system over a large document corpus.',
    checklist: [
      'Ingestion: chunk → embed → index in a vector DB',
      'Hybrid retrieval (vector + keyword/BM25)',
      'Reranking stage before the LLM',
      'Prompt assembly + context-window budget',
      'Caching (embeddings + frequent queries)',
      'Evaluation: faithfulness, relevance, recall@k',
      'Guardrails, citations, and hallucination handling',
    ],
  },
  {
    id: 'ml-training-pipeline',
    title: 'ML · Training & Feature Pipeline',
    prompt: 'Design the pipeline that turns raw data into a deployed model.',
    checklist: [
      'Data ingestion + validation (schema/drift checks)',
      'Feature engineering + feature store (train/serve parity)',
      'Training orchestration (scheduled retrains)',
      'Experiment tracking + model registry',
      'Offline eval gate before promotion',
      'Batch vs online serving path',
    ],
  },
  {
    id: 'ml-serving',
    title: 'ML · Real-Time Model Serving',
    prompt: 'Design low-latency online inference at scale (e.g. fraud, ranking).',
    checklist: [
      'Model server + autoscaling behind a load balancer',
      'Real-time feature fetch (low-latency store)',
      'Batching / GPU utilization for throughput',
      'A/B testing + shadow deployments',
      'Model versioning + safe rollback',
      'Monitoring: latency, drift, prediction quality',
      'Fallback when the model/feature store is down',
    ],
  },
]
