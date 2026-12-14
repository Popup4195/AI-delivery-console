import { NavLink, Route, Routes } from 'react-router-dom'
import BackendStatus from "./BackendStatus.tsx";

const pages = [
    { path: '/', label: 'Task Board' },
    { path: '/approvals', label: 'Approvals' },
    { path: '/execution', label: 'Execution' },
    { path: '/evidence', label: 'Evidence' },
]

export default function App() {
    return (
        <>
            <header className="border-b bg-white">
                <nav
                    aria-label="Main navigation"
                    className="mx-auto flex max-w-5xl flex-wrap gap-6 px-6 py-4"
                >
                    {pages.map(({ path, label }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end
                            className={({ isActive }) =>
                                isActive ? 'font-semibold text-blue-700' : 'text-slate-700'
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-8">
                <Routes>
                    {pages.map(({ path, label }) => (
                        <Route
                            key={path}
                            path={path}
                            element={
                                <>
                                    <h1 className="text-2xl font-semibold">{label}</h1>
                                    {path === '/' && <BackendStatus />}
                                </>
                            }
                        />
                    ))}
                </Routes>
            </main>
        </>
    )
}