/* eslint-disable */
import * as jspb from "google-protobuf";

// base class that stores fields in an array, same layout as jspb.Message
// but without relying on undocumented internal methods
class Msg extends jspb.Message {
  private _data: Record<number, any> = {};

  protected _get<T>(f: number, d: T): T {
    return this._data[f] !== undefined ? this._data[f] : d;
  }
  protected _set(f: number, v: any) {
    this._data[f] = v;
  }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  toObject(): {} { return this._data; }
}

// Timestamp (google.protobuf.Timestamp)
export class Timestamp extends Msg {
  getSeconds(): number { return this._get(1, 0); }
  setSeconds(v: number) { this._set(1, v); }
  getNanos(): number { return this._get(2, 0); }
  setNanos(v: number) { this._set(2, v); }

  toDate(): Date { return new Date(this.getSeconds() * 1000 + this.getNanos() / 1e6); }
  static fromDate(d: Date): Timestamp {
    const ts = new Timestamp();
    ts.setSeconds(Math.floor(d.getTime() / 1000));
    ts.setNanos((d.getTime() % 1000) * 1e6);
    return ts;
  }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    Timestamp.write(this, w);
    return w.getResultBuffer();
  }
  static write(msg: Timestamp, w: jspb.BinaryWriter) {
    const s = msg.getSeconds(); if (s !== 0) w.writeInt64(1, s);
    const n = msg.getNanos(); if (n !== 0) w.writeInt32(2, n);
  }
  static read(msg: Timestamp, r: jspb.BinaryReader): Timestamp {
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: msg.setSeconds(r.readInt64()); break;
        case 2: msg.setNanos(r.readInt32()); break;
        default: r.skipField();
      }
    }
    return msg;
  }
  static deserializeBinaryFromReader = Timestamp.read;
  static serializeBinaryToWriter = Timestamp.write;
  static deserializeBinary(bytes: Uint8Array): Timestamp {
    return Timestamp.read(new Timestamp(), new jspb.BinaryReader(bytes));
  }
}

// --- Appointment ---

export class Appointment extends Msg {
  getId(): string { return this._get(1, ""); }
  setId(v: string) { this._set(1, v); }
  getTitle(): string { return this._get(2, ""); }
  setTitle(v: string) { this._set(2, v); }
  getDescription(): string { return this._get(3, ""); }
  setDescription(v: string) { this._set(3, v); }
  getStartTime(): Timestamp | undefined { return this._get(4, undefined); }
  setStartTime(v: Timestamp) { this._set(4, v); }
  getEndTime(): Timestamp | undefined { return this._get(5, undefined); }
  setEndTime(v: Timestamp) { this._set(5, v); }
  getUserId(): string { return this._get(6, ""); }
  setUserId(v: string) { this._set(6, v); }
  getStatus(): string { return this._get(7, ""); }
  setStatus(v: string) { this._set(7, v); }
  getLocation(): string { return this._get(8, ""); }
  setLocation(v: string) { this._set(8, v); }
  getAttendeeIdsList(): string[] { return this._get(9, []); }
  setAttendeeIdsList(v: string[]) { this._set(9, v); }
  getCreatedAt(): Timestamp | undefined { return this._get(10, undefined); }
  setCreatedAt(v: Timestamp) { this._set(10, v); }
  getUpdatedAt(): Timestamp | undefined { return this._get(11, undefined); }
  setUpdatedAt(v: Timestamp) { this._set(11, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    Appointment.write(this, w);
    return w.getResultBuffer();
  }
  static write(m: Appointment, w: jspb.BinaryWriter) {
    const f1 = m.getId(); if (f1) w.writeString(1, f1);
    const f2 = m.getTitle(); if (f2) w.writeString(2, f2);
    const f3 = m.getDescription(); if (f3) w.writeString(3, f3);
    const f4 = m.getStartTime(); if (f4) w.writeMessage(4, f4, Timestamp.write);
    const f5 = m.getEndTime(); if (f5) w.writeMessage(5, f5, Timestamp.write);
    const f6 = m.getUserId(); if (f6) w.writeString(6, f6);
    const f7 = m.getStatus(); if (f7) w.writeString(7, f7);
    const f8 = m.getLocation(); if (f8) w.writeString(8, f8);
    const f9 = m.getAttendeeIdsList(); if (f9.length) f9.forEach(s => w.writeString(9, s));
    const f10 = m.getCreatedAt(); if (f10) w.writeMessage(10, f10, Timestamp.write);
    const f11 = m.getUpdatedAt(); if (f11) w.writeMessage(11, f11, Timestamp.write);
  }
  static read(m: Appointment, r: jspb.BinaryReader): Appointment {
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: m.setId(r.readString()); break;
        case 2: m.setTitle(r.readString()); break;
        case 3: m.setDescription(r.readString()); break;
        case 4: { const t = new Timestamp(); r.readMessage(t, Timestamp.read); m.setStartTime(t); break; }
        case 5: { const t = new Timestamp(); r.readMessage(t, Timestamp.read); m.setEndTime(t); break; }
        case 6: m.setUserId(r.readString()); break;
        case 7: m.setStatus(r.readString()); break;
        case 8: m.setLocation(r.readString()); break;
        case 9: { const list = m.getAttendeeIdsList(); list.push(r.readString()); m.setAttendeeIdsList(list); break; }
        case 10: { const t = new Timestamp(); r.readMessage(t, Timestamp.read); m.setCreatedAt(t); break; }
        case 11: { const t = new Timestamp(); r.readMessage(t, Timestamp.read); m.setUpdatedAt(t); break; }
        default: r.skipField();
      }
    }
    return m;
  }
  static deserializeBinaryFromReader = Appointment.read;
  static serializeBinaryToWriter = Appointment.write;
  static deserializeBinary(bytes: Uint8Array): Appointment {
    return Appointment.read(new Appointment(), new jspb.BinaryReader(bytes));
  }
}

// --- Auth ---

export class RegisterRequest extends Msg {
  getEmail(): string { return this._get(1, ""); }
  setEmail(v: string) { this._set(1, v); }
  getPassword(): string { return this._get(2, ""); }
  setPassword(v: string) { this._set(2, v); }
  getName(): string { return this._get(3, ""); }
  setName(v: string) { this._set(3, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getEmail()) w.writeString(1, this.getEmail());
    if (this.getPassword()) w.writeString(2, this.getPassword());
    if (this.getName()) w.writeString(3, this.getName());
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): RegisterRequest { return new RegisterRequest(); }
}

export class RegisterResponse extends Msg {
  getUserId(): string { return this._get(1, ""); }
  getToken(): string { return this._get(2, ""); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): RegisterResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new RegisterResponse();
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: m._set(1, r.readString()); break;
        case 2: m._set(2, r.readString()); break;
        default: r.skipField();
      }
    }
    return m;
  }
}

export class LoginRequest extends Msg {
  getEmail(): string { return this._get(1, ""); }
  setEmail(v: string) { this._set(1, v); }
  getPassword(): string { return this._get(2, ""); }
  setPassword(v: string) { this._set(2, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getEmail()) w.writeString(1, this.getEmail());
    if (this.getPassword()) w.writeString(2, this.getPassword());
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): LoginRequest { return new LoginRequest(); }
}

export class LoginResponse extends Msg {
  getToken(): string { return this._get(1, ""); }
  getUserId(): string { return this._get(2, ""); }
  getName(): string { return this._get(3, ""); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): LoginResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new LoginResponse();
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: m._set(1, r.readString()); break;
        case 2: m._set(2, r.readString()); break;
        case 3: m._set(3, r.readString()); break;
        default: r.skipField();
      }
    }
    return m;
  }
}

// --- CRUD ---

export class CreateAppointmentRequest extends Msg {
  getTitle(): string { return this._get(1, ""); }
  setTitle(v: string) { this._set(1, v); }
  getDescription(): string { return this._get(2, ""); }
  setDescription(v: string) { this._set(2, v); }
  getStartTime(): Timestamp | undefined { return this._get(3, undefined); }
  setStartTime(v: Timestamp) { this._set(3, v); }
  getEndTime(): Timestamp | undefined { return this._get(4, undefined); }
  setEndTime(v: Timestamp) { this._set(4, v); }
  getLocation(): string { return this._get(5, ""); }
  setLocation(v: string) { this._set(5, v); }
  getAttendeeIdsList(): string[] { return this._get(6, []); }
  setAttendeeIdsList(v: string[]) { this._set(6, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getTitle()) w.writeString(1, this.getTitle());
    if (this.getDescription()) w.writeString(2, this.getDescription());
    const s = this.getStartTime(); if (s) w.writeMessage(3, s, Timestamp.write);
    const e = this.getEndTime(); if (e) w.writeMessage(4, e, Timestamp.write);
    if (this.getLocation()) w.writeString(5, this.getLocation());
    const a = this.getAttendeeIdsList(); if (a.length) a.forEach(id => w.writeString(6, id));
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): CreateAppointmentRequest { return new CreateAppointmentRequest(); }
}

export class CreateAppointmentResponse extends Msg {
  getAppointment(): Appointment | undefined { return this._get(1, undefined); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): CreateAppointmentResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new CreateAppointmentResponse();
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: { const a = new Appointment(); r.readMessage(a, Appointment.read); m._set(1, a); break; }
        default: r.skipField();
      }
    }
    return m;
  }
}

export class ListAppointmentsRequest extends Msg {
  getRangeStart(): Timestamp | undefined { return this._get(1, undefined); }
  setRangeStart(v: Timestamp) { this._set(1, v); }
  getRangeEnd(): Timestamp | undefined { return this._get(2, undefined); }
  setRangeEnd(v: Timestamp) { this._set(2, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    const s = this.getRangeStart(); if (s) w.writeMessage(1, s, Timestamp.write);
    const e = this.getRangeEnd(); if (e) w.writeMessage(2, e, Timestamp.write);
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): ListAppointmentsRequest { return new ListAppointmentsRequest(); }
}

export class ListAppointmentsResponse extends Msg {
  getAppointmentsList(): Appointment[] { return this._get(1, []); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): ListAppointmentsResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new ListAppointmentsResponse();
    const list: Appointment[] = [];
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: { const a = new Appointment(); r.readMessage(a, Appointment.read); list.push(a); break; }
        default: r.skipField();
      }
    }
    m._set(1, list);
    return m;
  }
}

export class GetAppointmentRequest extends Msg {
  getId(): string { return this._get(1, ""); }
  setId(v: string) { this._set(1, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getId()) w.writeString(1, this.getId());
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): GetAppointmentRequest { return new GetAppointmentRequest(); }
}

export class GetAppointmentResponse extends Msg {
  getAppointment(): Appointment | undefined { return this._get(1, undefined); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): GetAppointmentResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new GetAppointmentResponse();
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: { const a = new Appointment(); r.readMessage(a, Appointment.read); m._set(1, a); break; }
        default: r.skipField();
      }
    }
    return m;
  }
}

export class UpdateAppointmentRequest extends Msg {
  getId(): string { return this._get(1, ""); }
  setId(v: string) { this._set(1, v); }
  getTitle(): string { return this._get(2, ""); }
  setTitle(v: string) { this._set(2, v); }
  getDescription(): string { return this._get(3, ""); }
  setDescription(v: string) { this._set(3, v); }
  getStartTime(): Timestamp | undefined { return this._get(4, undefined); }
  setStartTime(v: Timestamp) { this._set(4, v); }
  getEndTime(): Timestamp | undefined { return this._get(5, undefined); }
  setEndTime(v: Timestamp) { this._set(5, v); }
  getLocation(): string { return this._get(6, ""); }
  setLocation(v: string) { this._set(6, v); }
  getAttendeeIdsList(): string[] { return this._get(7, []); }
  setAttendeeIdsList(v: string[]) { this._set(7, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getId()) w.writeString(1, this.getId());
    if (this.getTitle()) w.writeString(2, this.getTitle());
    if (this.getDescription()) w.writeString(3, this.getDescription());
    const s = this.getStartTime(); if (s) w.writeMessage(4, s, Timestamp.write);
    const e = this.getEndTime(); if (e) w.writeMessage(5, e, Timestamp.write);
    if (this.getLocation()) w.writeString(6, this.getLocation());
    const a = this.getAttendeeIdsList(); if (a.length) a.forEach(id => w.writeString(7, id));
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): UpdateAppointmentRequest { return new UpdateAppointmentRequest(); }
}

export class UpdateAppointmentResponse extends Msg {
  getAppointment(): Appointment | undefined { return this._get(1, undefined); }

  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(bytes: Uint8Array): UpdateAppointmentResponse {
    const r = new jspb.BinaryReader(bytes);
    const m = new UpdateAppointmentResponse();
    while (r.nextField()) {
      if (r.isEndGroup()) break;
      switch (r.getFieldNumber()) {
        case 1: { const a = new Appointment(); r.readMessage(a, Appointment.read); m._set(1, a); break; }
        default: r.skipField();
      }
    }
    return m;
  }
}

export class DeleteAppointmentRequest extends Msg {
  getId(): string { return this._get(1, ""); }
  setId(v: string) { this._set(1, v); }

  serializeBinary(): Uint8Array {
    const w = new jspb.BinaryWriter();
    if (this.getId()) w.writeString(1, this.getId());
    return w.getResultBuffer();
  }
  static deserializeBinary(_bytes: Uint8Array): DeleteAppointmentRequest { return new DeleteAppointmentRequest(); }
}

export class DeleteAppointmentResponse extends Msg {
  serializeBinary(): Uint8Array { return new Uint8Array(); }
  static deserializeBinary(_bytes: Uint8Array): DeleteAppointmentResponse { return new DeleteAppointmentResponse(); }
}
