"use client";

import { useMemo, useState } from "react";

type Workspace = { id: string; name: string; description: string; language: string; updated: string; files: number; color: string };

const starterWorkspaces: Workspace[] = [
    { id: "1", name: "Portfolio Website", description: "Personal portfolio and projects showcase.", language: "TypeScript", updated: "Edited 2 hours ago", files: 12, color: "violet" },
    { id: "2", name: "Weather App", description: "A minimal weather dashboard powered by an API.", language: "JavaScript", updated: "Edited yesterday", files: 8, color: "blue" },
    { id: "3", name: "Algorithm Playground", description: "Visualising data structures and algorithms.", language: "Python", updated: "Edited 3 days ago", files: 6, color: "green" },
];

const languageIcon: Record<string, string> = { TypeScript: "TS", JavaScript: "JS", Python: "PY", HTML: "HT" };

export default function WorkspacesPage() {
    const [workspaces, setWorkspaces] = useState(starterWorkspaces);
    const [query, setQuery] = useState("");
    const [showCreate, setShowCreate] = useState(false);
    const [newName, setNewName] = useState("");
    const [menuFor, setMenuFor] = useState<string | null>(null);
    const [userMenu, setUserMenu] = useState(false);

    const filtered = useMemo(() => workspaces.filter(w => `${w.name} ${w.description} ${w.language}`.toLowerCase().includes(query.toLowerCase())), [workspaces, query]);

    function createWorkspace() {
        const name = newName.trim();
        if (!name) return;
        const item: Workspace = { id: crypto.randomUUID(), name, description: "Your new workspace is ready to build.", language: "TypeScript", updated: "Created just now", files: 0, color: ["violet", "blue", "green"][workspaces.length % 3] };
        setWorkspaces(current => [item, ...current]);
        setNewName("");
        setShowCreate(false);
    }

    function renameWorkspace(id: string) {
        const current = workspaces.find(w => w.id === id);
        if (!current) return;
        const name = window.prompt("Rename workspace", current.name)?.trim();
        if (name) setWorkspaces(items => items.map(w => w.id === id ? { ...w, name } : w));
        setMenuFor(null);
    }

    function deleteWorkspace(id: string) {
        const current = workspaces.find(w => w.id === id);
        if (current && window.confirm(`Delete “${current.name}” from this demo?`)) setWorkspaces(items => items.filter(w => w.id !== id));
        setMenuFor(null);
    }

    return (
        <main className="cc-shell">
            <aside className="cc-sidebar">
                <a className="cc-brand" href="/workspaces"><span className="cc-brand-mark"><CodeMark /></span><span>collab<span className="cc-brand-accent">code</span></span></a>
                <div className="cc-side-label">WORKSPACE</div>
                <a className="cc-nav-item active" href="/workspaces"><GridMark /> My workspaces <span className="cc-nav-count">{workspaces.length}</span></a>
                <a className="cc-nav-item" href="/settings"><SettingsMark /> Settings</a>
                <div className="cc-side-bottom">
                    <div className="cc-help-card"><div className="cc-help-icon">✦</div><strong>Build something great.</strong><p>Your ideas, one workspace at a time.</p></div>
                    <div className="cc-profile">
                        <div className="cc-avatar">JD</div><div className="cc-profile-text"><strong>Jamie Doe</strong><span>jamie@example.com</span></div>
                        <button className="cc-icon-btn" aria-label="Account menu" onClick={() => setUserMenu(v => !v)}>•••</button>
                        {userMenu && <div className="cc-popover cc-user-pop"><button onClick={() => { window.location.href = "/login"; }}>Log out</button></div>}
                    </div>
                </div>
            </aside>

            <section className="cc-main">
                <header className="cc-topbar"><div className="cc-breadcrumb"><span>Workspace</span><span className="cc-slash">/</span><strong>My workspaces</strong></div><div className="cc-top-actions"><span className="cc-status-dot" /> All changes saved <div className="cc-avatar cc-avatar-small">JD</div></div></header>
                <div className="cc-content">
                    <div className="cc-welcome-row"><div><div className="cc-eyebrow">YOUR SPACE, YOUR CODE</div><h1>Good to see you, Jamie <span className="cc-wave">✳</span></h1><p className="cc-subtitle">Pick up where you left off, or start something new.</p></div><button className="cc-primary" onClick={() => setShowCreate(true)}><span className="cc-plus">＋</span> New workspace</button></div>
                    <div className="cc-stats"><div className="cc-stat"><span className="cc-stat-icon purple">▦</span><div><strong>{workspaces.length}</strong><span>Workspaces</span></div></div><div className="cc-stat"><span className="cc-stat-icon blue">⌘</span><div><strong>{workspaces.reduce((n, w) => n + w.files, 0)}</strong><span>Total files</span></div></div><div className="cc-stat"><span className="cc-stat-icon green">◷</span><div><strong>Recently active</strong><span>Keep your momentum</span></div></div></div>
                    <div className="cc-section-heading"><div><h2>Your workspaces</h2><p>Organised projects, ready when you are.</p></div><label className="cc-search"><SearchMark /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search workspaces..." /></label></div>
                    {filtered.length ? <div className="cc-workspace-grid">{filtered.map(w => <article className="cc-workspace-card" key={w.id}>
                        <div className="cc-card-top"><div className={`cc-project-icon ${w.color}`}><CodeMark /></div><button className="cc-icon-btn" aria-label={`Options for ${w.name}`} onClick={() => setMenuFor(menuFor === w.id ? null : w.id)}>•••</button>{menuFor === w.id && <div className="cc-popover"><button onClick={() => renameWorkspace(w.id)}>Rename</button><button className="danger" onClick={() => deleteWorkspace(w.id)}>Delete</button></div>}</div>
                        <h3>{w.name}</h3><p className="cc-card-description">{w.description}</p><div className="cc-card-meta"><span className="cc-language"><i className={w.color}>{languageIcon[w.language] || "⌘"}</i>{w.language}</span><span>{w.files} files</span></div><div className="cc-card-footer"><span>{w.updated}</span><a className="cc-open-link" href={`/workspaces/${w.id}`}>Open workspace <span>↗</span></a></div>
                    </article>)}</div> : <div className="cc-empty"><div className="cc-empty-icon">⌕</div><h3>No workspaces found</h3><p>Try another search or create a workspace.</p><button className="cc-primary" onClick={() => setShowCreate(true)}>＋ New workspace</button></div>}
                    <div className="cc-tip"><span>✦</span><div><strong>Small steps lead to great things.</strong><p>Start with an idea, create a workspace, and bring it to life.</p></div></div>
                </div>
            </section>

            {showCreate && <div className="cc-modal-backdrop" onClick={() => setShowCreate(false)}><section className="cc-modal" onClick={e => e.stopPropagation()}><button className="cc-modal-close" onClick={() => setShowCreate(false)}>×</button><div className="cc-modal-icon"><CodeMark /></div><h2>Create a workspace</h2><p>Give your next idea a place to grow.</p><label className="cc-field-label" htmlFor="workspace-name">Workspace name</label><input id="workspace-name" className="cc-text-input" autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. My awesome project" onKeyDown={e => e.key === "Enter" && createWorkspace()} /><div className="cc-modal-actions"><button className="cc-secondary" onClick={() => setShowCreate(false)}>Cancel</button><button className="cc-primary" onClick={createWorkspace} disabled={!newName.trim()}>Create workspace <span>→</span></button></div></section></div>}
        </main>
    );
}

function CodeMark() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function GridMark() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" /><rect x="14" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" /><rect x="4" y="14" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" /><rect x="14" y="14" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" /></svg> }
function SettingsMark() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8-.2 1.7 1.7 0 0 0-1 1.5v.2h-3.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.2l-.2.1-1.7-2.9.1-.1A1.7 1.7 0 0 0 7.4 15a1.7 1.7 0 0 0-1.5-1H5.7v-3.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.2-1.8l-.1-.2 2.9-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h3.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.2l.2-.1 1.7 2.9-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2v3.4h-.2a1.7 1.7 0 0 0-1.5 1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg> }
function SearchMark() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg> }