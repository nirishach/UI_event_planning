import Navbar from "../Components/Navbar";
import EventCard from "../Components/EventCard";
import Shimmer from "../Components/Shimmer";
import Error from "../Components/Error";
import { useEffect, useState } from "react";
import { getEvents } from "../api/eventService";

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

 useEffect(() => {
  getEvents()
    .then((res) => {
      console.log("API RESPONSE ", res);
      console.log("EVENT DATA ", res.data);
      setEvents(res.data);
    })
    .catch((err) => {
      console.error("API FAILED ", err);
    })
    .finally(() => setLoading(false));
}, []);


  if (loading) return <Shimmer />;
  if (error) return <Error message="Failed to load events" />;

  return (
    <>
      <Navbar />
      <div style={styles.container}>
  {events.length === 0 ? (
    <p>No events available</p>
  ) : (
    events.map((event) => (
      <EventCard key={event.id} event={event} />
    ))
  )}
</div>
    </>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
    padding: "20px",
  },
};

export default Dashboard;
