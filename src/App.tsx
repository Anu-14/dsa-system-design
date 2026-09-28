import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, Stethoscope, GraduationCap, ListChecks, Repeat, MessagesSquare, Network, ScrollText, Brain } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Plan from './pages/Plan'
import Diagnostic from './pages/Diagnostic'
import Learn from './pages/Learn'
import Practice from './pages/Practice'
import Review from './pages/Review'
import MockInterview from './pages/MockInterview'
import SystemDesign from './pages/SystemDesign'
import CheatSheets from './pages/CheatSheets'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/plan', label: 'Study Plan', icon: CalendarDays },
  { to: '/diagnostic', label: 'Diagnostic', icon: Stethoscope },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/practice', label: 'Practice', icon: ListChecks },
  { to: '/review', label: 'Review', icon: Repeat },
  { to: '/interview', label: 'Mock Interview', icon: MessagesSquare },
  { to: '/design', label: 'System Design', icon: Network },
  { to: '/cheatsheets', label: 'Cheat Sheets', icon: ScrollText },
]

export default function App() {
  return (
    <div className="flex h-full">
      <aside className="flex w-16 shrink-0 flex-col border-r border-slate-800 bg-slate-950/60 p-2 lg:w-60 lg:p-4">
        <div className="mb-8 flex items-center gap-2 px-1 lg:px-2">
          <Brain className="h-6 w-6 shrink-0 text-indigo-400" />
          <div className="hidden leading-tight lg:block">
            <div className="text-sm font-semibold text-slate-100">DSA & Design</div>
            <div className="text-xs text-slate-500">Trainer</div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={({ isActive }) =>
                `flex items-center justify-center gap-3 rounded-lg px-3 py-2 text-sm transition lg:justify-start ${
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-300'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden lg:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto hidden px-2 pt-4 text-[11px] leading-relaxed text-slate-600 lg:block">
          Progress is saved locally in your browser.
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/review" element={<Review />} />
          <Route path="/interview" element={<MockInterview />} />
          <Route path="/design" element={<SystemDesign />} />
          <Route path="/cheatsheets" element={<CheatSheets />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}
