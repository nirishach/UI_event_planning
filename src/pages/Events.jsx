import { useState } from "react";
import EventCard from "../Components/EventCard";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Events() {
  const [events, setEvents] = useLocalStorage("events", []);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const isValidEventName = (value) => {
    if (!value.trim()) return false;
    if (!isNaN(value)) return false;
    if (value.trim().length < 3) return false;
    return true;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (!isValidEventName(value)) {
      setError("Enter a valid event name (min 3 letters, not numbers)");
    } else {
      setError("");
    }
  };

  const addEvent = () => {
    // 🚫 HARD STOP
    if (!isValidEventName(name)) {
      setError("Enter a valid event name before adding");
      return;
    }

    setEvents([
      ...events,
      { id: Date.now(), name: name.trim() }
    ]);

    setName("");
    setError("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Event</h2>

      <input
        value={name}
        onChange={handleChange}
        placeholder="Event name"
        style={{
          padding: "8px",
          border: error ? "1px solid red" : "1px solid #ccc"
        }}
      />

      <button
        onClick={addEvent}
        disabled={!isValidEventName(name)}
        style={{ marginLeft: "10px" }}
      >
        Add
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onDelete={(id) =>
            setEvents(events.filter((e) => e.id !== id))
          }
        />
      ))}
    </div>
  );
}

