"use client";

import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);
    const [error, setError] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        // Connect this handler to your authentication API.
        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }
        setError("Frontend demo — connect your login API here.");
    }

    return (
        <main className="cc-auth-page">
            <div className="cc-auth-orb orb-one" /><div className="cc-auth-orb orb-two" />
            <header className="cc-auth-header"><a className="cc-brand" href="/"><span className="cc-brand-mark"><CodeMark /></span><span>collab<span className="cc-brand-accent">code</span></span></a><span className="cc-auth-header-note">New to CollabCode? <a href="/register">Create an account <span>↗</span></a></span></header>
            <section className="cc-auth-layout">
                <div className="cc-auth-story"><div className="cc-auth-kicker"><span className="cc-kicker-dot" /> YOUR IDE. YOUR TEAM. YOUR FLOW.</div><h1>Code something<br /><span>extraordinary.</span></h1><p>A focused space for your ideas to become real. Pick up where you left off and keep building.</p>
                    <div className="cc-code-window"><div className="cc-code-titlebar"><div className="cc-window-dots"><i /><i /><i /></div><span>hello-world.ts</span><span className="cc-code-live">● Live</span></div><div className="cc-code-body"><div className="cc-code-line"><span className="cc-line-number">1</span><code><b>const</b> idea = <em>"something great"</em>;</code></div><div className="cc-code-line"><span className="cc-line-number">2</span><code><b>function</b> <strong>build</strong>() {"{"}</code></div><div className="cc-code-line"><span className="cc-line-number">3</span><code>&nbsp;&nbsp;<b>return</b> idea + <em>" ✨"</em>;</code></div><div className="cc-code-line"><span className="cc-line-number">4</span><code>{"}"}</code></div><div className="cc-code-line"><span className="cc-line-number">5</span><code><strong>build</strong>();<span className="cc-cursor" /></code></div></div><div className="cc-code-bottom"><span><i /> TypeScript</span><span>Ln 5, Col 9</span><span>UTF-8</span></div></div>
                    <div className="cc-auth-proof"><div className="cc-proof-avatars"><span>J</span><span>A</span><span>M</span><span>＋</span></div><div><strong>Made for makers</strong><p>From first line to final deploy.</p></div></div>
                </div>
                <div className="cc-login-card"><div className="cc-login-card-top"><div className="cc-login-symbol"><CodeMark /></div><div className="cc-auth-kicker">WELCOME BACK</div><h2>Log in to your account</h2><p>Your work is right where you left it.</p></div>
                    <form onSubmit={handleSubmit} className="cc-login-form"><label htmlFor="email">Email address</label><div className="cc-input-wrap"><span className="cc-input-icon">✉</span><input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required /></div>
                        <div className="cc-password-heading"><label htmlFor="password">Password</label><a href="/forgot-password">Forgot password?</a></div><div className="cc-input-wrap"><span className="cc-input-icon">⌑</span><input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required /><button type="button" className="cc-show-password" onClick={() => setShowPassword(v => !v)}>{showPassword ? "Hide" : "Show"}</button></div>
                        <label className="cc-remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> <span>Keep me logged in</span></label>
                        {error && <div className="cc-form-message" role="status">{error}</div>}
                        <button className="cc-login-submit" type="submit">Log in <span>→</span></button>
                    </form>
                    <div className="cc-login-divider"><span>OR CONTINUE WITH</span></div><button className="cc-social-button" type="button" onClick={() => setError("Connect your OAuth provider here.")}><GoogleMark /> Continue with Google</button><div className="cc-login-signup">Don't have an account? <a href="/register">Sign up</a></div>
                </div>
            </section>
            <footer className="cc-auth-footer"><span>© 2026 CollabCode</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/help">Help</a></div><span className="cc-footer-secure">Secure sign in</span></footer>
        </main>
    );
}
function CodeMark() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function GoogleMark() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.37Z" /><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.4l-3.24-2.52c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.75-5.59-4.1H3.06v2.6A10 10 0 0 0 12 22Z" /><path fill="#FBBC05" d="M6.41 13.94a6 6 0 0 1 0-3.88v-2.6H3.06a10 10 0 0 0 0 9.08l3.35-2.6Z" /><path fill="#EA4335" d="M12 5.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.97 2.98 14.7 2 12 2a10 10 0 0 0-8.94 5.46l3.35 2.6c.79-2.35 2.99-4.1 5.59-4.1Z" /></svg> }
