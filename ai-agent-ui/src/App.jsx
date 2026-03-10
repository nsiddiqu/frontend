import { useEffect, useState } from "react";
import { getServerHealth, getSessions, killSession } from "./api";

function App() {

  const [health, setHealth] = useState("");
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    getServerHealth().then(res => setHealth(res.data.status));
    getSessions().then(res => setSessions(res.data));
  }, []);

  const kill = (spid) => {
    killSession(spid).then(() => alert("Session killed"));
  };

  return (
    <div>
      <h1>SQL Server AI Agent</h1>

      <h2>Server Health</h2>
      <p>{health}</p>

      <h2>Sessions</h2>

      <table border="1">
        <thead>
          <tr>
            <th>SPID</th>
            <th>User</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map(s => (
            <tr key={s.spid}>
              <td>{s.spid}</td>
              <td>{s.login}</td>
              <td>
                <button onClick={() => kill(s.spid)}>Kill</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default App;