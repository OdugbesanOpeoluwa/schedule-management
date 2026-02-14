import { useState, useEffect, type FormEvent } from "react";
import { rpc } from "../lib/client";
import { ScheduleService } from "../gen/service";
import {
    CreateAppointmentRequest,
    UpdateAppointmentRequest,
    Timestamp,
} from "../gen/appointment_pb";

export function AppointmentForm({
    editId,
    initialData,
    onDone,
}: {
    editId?: string;
    initialData?: any;
    onDone: () => void;
}) {
    const [title, setTitle] = useState(initialData?.title || "");
    const [desc, setDesc] = useState(initialData?.description || "");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const [location, setLocation] = useState(initialData?.location || "");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            // format dates for datetime-local input (YYYY-MM-DDTHH:mm)
            const fmt = (d: Date) => d.toISOString().slice(0, 16);
            setStart(fmt(initialData.startTime));
            setEnd(fmt(initialData.endTime));
        }
    }, [initialData]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        const s = new Date(start);
        const en = new Date(end);
        if (en <= s) {
            setError("End must be after start");
            return;
        }

        setLoading(true);
        try {
            if (editId) {
                const req = new UpdateAppointmentRequest();
                req.setId(editId);
                req.setTitle(title);
                req.setDescription(desc);
                req.setStartTime(Timestamp.fromDate(s));
                req.setEndTime(Timestamp.fromDate(en));
                req.setLocation(location);
                await rpc(ScheduleService.UpdateAppointment, req);
            } else {
                const req = new CreateAppointmentRequest();
                req.setTitle(title);
                req.setDescription(desc);
                req.setStartTime(Timestamp.fromDate(s));
                req.setEndTime(Timestamp.fromDate(en));
                req.setLocation(location);
                await rpc(ScheduleService.CreateAppointment, req);
            }
            onDone();
        } catch (err: any) {
            setError(err.message || "failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="apt-form">
            <h2>{editId ? "Edit" : "New"} Appointment</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
                <textarea placeholder="Description (optional)" value={desc} onChange={e => setDesc(e.target.value)} />
                <label>Start<input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} required /></label>
                <label>End<input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} required /></label>
                <input placeholder="Location (optional)" value={location} onChange={e => setLocation(e.target.value)} />
                {error && <p className="err">{error}</p>}
                <div className="form-btns">
                    <button type="submit" disabled={loading}>{loading ? "..." : editId ? "Update" : "Create"}</button>
                    <button type="button" onClick={onDone}>Cancel</button>
                </div>
            </form>
        </div>
    );
}
