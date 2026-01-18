export default function CreateTicket() {
  return (
    <div>
      <h2>Create Ticket</h2>

      <input placeholder="Title" /><br /><br />
      <textarea placeholder="Description"></textarea><br /><br />

      <button onClick={() => alert("Ticket Created (frontend only)")}>
        Submit
      </button>
    </div>
  );
}