import { useState, type FormEvent } from "react";
import { rpc } from "../lib/client";
import { ScheduleService } from "../gen/service";
import { RegisterRequest } from "../gen/appointment_pb";
import { useAuth } from "../hooks/useAuth";

export function Register({ onSwitch }: { onSwitch: () => void }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }
        setLoading(true);
        try {
            const req = new RegisterRequest();
            req.setEmail(email);
            req.setPassword(password);
            req.setName(name);
            const res = await rpc(ScheduleService.Register, req);
            login(res.getToken(), res.getUserId(), name);
        } catch (err: any) {
            setError(err.message || "registration failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-box">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password (min 8 chars)" value={password} onChange={e => setPassword(e.target.value)} required />
                {error && <p className="err">{error}</p>}
                <button type="submit" disabled={loading}>{loading ? "..." : "Register"}</button>
            </form>
            <p className="switch">Have an account? <button type="button" onClick={onSwitch} className="link">Login</button></p>
        </div>
    );
}
