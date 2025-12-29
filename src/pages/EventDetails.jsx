import { useParams, Link } from "react-router-dom";

export default function EventDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Details</h2>
      <p><b>Event ID:</b> {id}</p>

      <div style={{ marginTop: "20px" }}>
        <Link to={`/budget/${id}`}>💰 Manage Budget</Link>
        <br /><br />
        <Link to={`/guests/${id}`}>👥 Manage Guests</Link>
      </div>
    </div>
  );
}
