import useSWR from "swr";
import React from "react";
const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function EventsPage() {
  const { data, mutate } = useSWR("/api/admin/events", fetcher, { refreshInterval: 3000 });
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Events</h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr><th>event_id</th><th>type</th><th>status</th><th>actions</th></tr>
        </thead>
        <tbody>
          {data.events.map((e: any) => (
            <tr key={e.event_id}>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>{e.event_id}</td>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>{e.type}</td>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>{e.status}</td>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>
                {e.status === "failed" && <button onClick={async () => { await fetch("/api/admin/replay", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ event_id: e.event_id }) }); mutate(); }}>Replay</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <SearchBox onSearch={mutate} />
    </div>
  );
}

function SearchBox({ onSearch }: { onSearch: () => void }) {
  const [q, setQ] = React.useState("");
  return (
    <div style={{ marginTop: 12 }}>
      <input placeholder="search event_id" value={q} onChange={e => setQ(e.target.value)} />
      <button onClick={async () => { await fetch("/api/admin/events?q=" + encodeURIComponent(q)); onSearch(); }}>Search</button>
    </div>
  );
}
