import { useState } from "react";
import { AuthContext, useAuthState } from "./hooks/useAuth";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { AppointmentList } from "./components/AppointmentList";
import { AppointmentForm } from "./components/AppointmentForm";
import "./App.css";

function App() {
  const auth = useAuthState();
  const [page, setPage] = useState<"login" | "register">("login");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | undefined>();
  const [refresh, setRefresh] = useState(0);

  function done() {
    setShowForm(false);
    setEditId(undefined);
    setRefresh(r => r + 1);
  }

  return (
    <AuthContext.Provider value={auth}>
      <div className="app">
        <header>
          <h1>Scheduler</h1>
          {auth.isLoggedIn && (
            <div className="hdr-right">
              <span>{auth.name}</span>
              <button onClick={auth.logout}>Logout</button>
            </div>
          )}
        </header>
        <main>
          {!auth.isLoggedIn ? (
            page === "login" ? (
              <Login onSwitch={() => setPage("register")} />
            ) : (
              <Register onSwitch={() => setPage("login")} />
            )
          ) : showForm ? (
            <AppointmentForm editId={editId} onDone={done} />
          ) : (
            <>
              <button className="new-btn" onClick={() => setShowForm(true)}>+ New Appointment</button>
              <AppointmentList onEdit={(id) => { setEditId(id); setShowForm(true); }} refresh={refresh} />
            </>
          )}
        </main>
      </div>
    </AuthContext.Provider>
  );
}

export default App;
