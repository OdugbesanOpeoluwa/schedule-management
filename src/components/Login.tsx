import { useState, type FormEvent } from "react";
import { rpc } from "../lib/client";
import { ScheduleService } from "../gen/service";
import { LoginRequest } from "../gen/appointment_pb";
import { useAuth } from "../hooks/useAuth";

export function Login({ onSwitch }: { onSwitch: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const req = new LoginRequest();
            req.setEmail(email);
            req.setPassword(password);
            const res = await rpc(ScheduleService.Login, req);
            login(res.getToken(), res.getUserId(), res.getName());
        } catch (err: any) {
            setError(err.message || "login failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-box">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
                {error && <p className="err">{error}</p>}
                <button type="submit" disabled={loading}>{loading ? "..." : "Login"}</button>
            </form>
            <p className="switch">No account? <button type="button" onClick={onSwitch} className="link">Register</button></p>
        </div>
    );
}
