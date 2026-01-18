export default function MyTickets() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];

  const myTickets = tickets.filter(
    (t) => t.createdBy === currentUser.email
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Tickets</h2>

      {myTickets.length === 0 && <p>No tickets created yet.</p>}

      {myTickets.map((ticket) => (
        <div
          key={ticket.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h4>{ticket.subject}</h4>
          <p>{ticket.description}</p>
          <p>
            <b>Priority:</b> {ticket.priority}
          </p>
          <p>
            <b>Status:</b> {ticket.status}
          </p>
          <small>Created at: {ticket.createdAt}</small>
        </div>
      ))}
    </div>
  );
}