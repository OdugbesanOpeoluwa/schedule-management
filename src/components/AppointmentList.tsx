import { useEffect, useState } from "react";
import { rpc } from "../lib/client";
import { ScheduleService } from "../gen/service";
import {
    ListAppointmentsRequest,
    DeleteAppointmentRequest,
    Timestamp,
} from "../gen/appointment_pb";

interface Apt {
    id: string;
    title: string;
    description: string;
    startTime: Date;
    endTime: Date;
    location: string;
    status: string;
}

export function AppointmentList({
    onEdit,
    refresh,
}: {
    onEdit: (id: string) => void;
    refresh: number;
}) {
    const [apts, setApts] = useState<Apt[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        load();
    }, [refresh]);

    async function load() {
        try {
            const req = new ListAppointmentsRequest();
            const from = new Date();
            from.setDate(from.getDate() - 30);
            const to = new Date();
            to.setDate(to.getDate() + 60);
            req.setRangeStart(Timestamp.fromDate(from));
            req.setRangeEnd(Timestamp.fromDate(to));

            const res = await rpc(ScheduleService.ListAppointments, req);
            const list = res.getAppointmentsList().map(a => ({
                id: a.getId(),
                title: a.getTitle(),
                description: a.getDescription(),
                startTime: a.getStartTime()?.toDate() ?? new Date(),
                endTime: a.getEndTime()?.toDate() ?? new Date(),
                location: a.getLocation(),
                status: a.getStatus(),
            }));
            setApts(list);
        } catch (err: any) {
            setError(err.message);
        }
    }

    async function handleDelete(id: string) {
        if (!confirm("Cancel this appointment?")) return;
        try {
            const req = new DeleteAppointmentRequest();
            req.setId(id);
            await rpc(ScheduleService.DeleteAppointment, req);
            load();
        } catch (err: any) {
            setError(err.message);
        }
    }

    return (
        <div className="apt-list">
            <h2>Appointments</h2>
            {error && <p className="err">{error}</p>}
            {apts.length === 0 && <p className="empty">No appointments yet.</p>}
            {apts.map(apt => (
                <div key={apt.id} className="apt-card">
                    <div className="apt-top">
                        <strong>{apt.title}</strong>
                        <span className={`badge ${apt.status}`}>{apt.status}</span>
                    </div>
                    <p className="apt-time">
                        {apt.startTime.toLocaleString()} — {apt.endTime.toLocaleString()}
                    </p>
                    {apt.location && <p className="apt-loc">📍 {apt.location}</p>}
                    {apt.description && <p className="apt-desc">{apt.description}</p>}
                    <div className="apt-btns">
                        <button onClick={() => onEdit(apt.id)}>Edit</button>
                        <button onClick={() => handleDelete(apt.id)} className="danger">Cancel</button>
                    </div>
                </div>
            ))}
        </div>
    );
}
