import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import EventBanner from "./EventDetailsBanner";

const EventCardDetails = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    document.title = "Eventora | Event Details";
    const favicon = document.getElementById("favicon");
    if (favicon) favicon.href = "Eventora.png";

    const storedEvents = JSON.parse(localStorage.getItem("selectedEvents")) || [];
    if (storedEvents.length > 0) {
      setEvents(storedEvents);
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      const updatedEvents = events.filter((event) => event.id !== id);
      setEvents(updatedEvents);

      const storedEvents = JSON.parse(localStorage.getItem("selectedEvents")) || [];
      const filteredEvents = storedEvents.filter((event) => event.id !== id);
      localStorage.setItem("selectedEvents", JSON.stringify(filteredEvents));

      const storedClickedIds = JSON.parse(localStorage.getItem("clickedEventIds")) || [];
      const updatedClickedIds = storedClickedIds.filter((eventId) => eventId !== id);
      localStorage.setItem("clickedEventIds", JSON.stringify(updatedClickedIds));

      window.dispatchEvent(new CustomEvent("eventDeleted", { detail: id }));
      alert("Event deleted successfully!");
    }
  };

  if (events.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-500">
        <p>No event details available</p>
      </div>
    );
  }

  return (
    <>
      <EventBanner />
     <section className="p-4 lg:p-8 bg-gray-50 text-gray-800">
  <h2 className="text-lg font-semibold text-indigo-600 mb-6 border-l-4 border-indigo-600 pl-2">
    OUR FEATURES BOOKING
  </h2>

  <div className="container mx-auto space-y-12">
    {events.map((event, index) => (
      <motion.div
        key={event.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`flex flex-col overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all bg-white ${
          index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        <motion.img
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
          src={event.thumbnail}
          alt={event.name}
          className="w-full lg:w-1/2 h-94 object-cover"
        />
        <div className="flex flex-col justify-center flex-1 p-6 bg-white">
          <span className="text-xs uppercase text-gray-500">{event.category}</span>
          <strong className="text-2xl my-2 text-gray-800">{event.name}</strong>
          <h3 className="text-3xl font-bold mb-4">{event.trinner_name}</h3>
          <p className="mb-6 text-gray-600">{event.description}</p>
          <div className="space-y-1 text-sm text-gray-700 mb-6">
            <p><strong>📅 Date:</strong> {event.date}</p>
            <p><strong>📍 Location:</strong> {event.location}</p>
            <p><strong>💰 Entry Fee:</strong> {event.entry_fee}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleDelete(event.id)}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Go Back
            </button>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>

    </>
  );
};

export default EventCardDetails;
