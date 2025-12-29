
const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '12px 0',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    background: '#fff',
    maxWidth: '350px',
  },
};

const EventCard = ({ event }) => {
  return (
    <div style={styles.card}>
      <h3>{event.Event}</h3>
      <p>📍 {event.location}</p>
      <p>📅 {new Date(event.date).toDateString()}</p>
      <p>👥 Guests: {event.guests}</p>
    </div>
  );
};

export default EventCard;