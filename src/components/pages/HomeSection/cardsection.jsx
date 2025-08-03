import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../Routes/AuthContext";
import { motion } from "framer-motion";

// Animation variants
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const EventCards = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clickedEventIds, setClickedEventIds] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const response = await fetch("events.json");
        const data = await response.json();
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    const savedIds = JSON.parse(localStorage.getItem("clickedEventIds")) || [];
    setClickedEventIds(savedIds);

    loadEvents();
  }, []);

  useEffect(() => {
    const handleEventDeleted = (e) => {
      const eventId = e.detail;
      setClickedEventIds((prev) => prev.filter((id) => id !== eventId));
    };

    window.addEventListener("eventDeleted", handleEventDeleted);
    return () => window.removeEventListener("eventDeleted", handleEventDeleted);
  }, []);

  const handleDetailsClick = (event) => {
    if (isAuthenticated) {
      setSelectedEvent(event);
      setShowModal(true);
    } else {
      navigate("/signin");
    }
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const confirmEventSelection = () => {
    const stored = JSON.parse(localStorage.getItem("selectedEvents")) || [];
    const alreadyExists = stored.some((e) => e.id === selectedEvent.id);

    if (!alreadyExists) {
      const updatedEvents = [...stored, selectedEvent];
      localStorage.setItem("selectedEvents", JSON.stringify(updatedEvents));
    }

    const updatedIds = [...clickedEventIds, selectedEvent.id];
    setClickedEventIds(updatedIds);
    localStorage.setItem("clickedEventIds", JSON.stringify(updatedIds));

    setShowModal(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    navigate("/dashboard");
  };

  return (
    <section className="bg-gray-50 py-10 px-4 min-h-screen">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed inset-x-0 top-0 flex justify-end px-4 py-6 z-50">
          <div className="max-w-sm w-full shadow-lg rounded px-4 py-3 bg-green-400 border-l-4 border-green-700 text-white">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">Success</p>
              <button onClick={() => setShowSuccess(false)}>✕</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center px-4 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full relative">
            <img
              src={selectedEvent.thumbnail}
              alt={selectedEvent.name}
              className="rounded-xl w-full h-40 object-cover mb-4"
            />
            <h3 className="text-xl font-bold text-gray-800 mb-2">{selectedEvent.name}</h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium text-gray-700">Category:</span> {selectedEvent.category}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium text-gray-700">Trainner:</span> {selectedEvent.trinner_name}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium text-gray-700">Date:</span> {selectedEvent.date}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium text-gray-700">Location:</span> {selectedEvent.location}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium text-gray-700">Fee:</span> {selectedEvent.entry_fee}
            </p>
            <p className="text-sm text-gray-500 mb-4 line-clamp-5">{selectedEvent.description}</p>

            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={confirmEventSelection}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Add to Dashboard
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="text-left max-w-4xl ml-18 mb-12">
        <h2 className="text-4xl font-extrabold text-blue-600">| Upcoming Events</h2>
        <p className="mt-2 text-gray-600">Explore the latest events in your area</p>
      </div>

      {/* Event Grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading events...</p>
      ) : (
        <>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {events.slice(0, visibleCount).map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onDetailsClick={handleDetailsClick}
                isDisabled={clickedEventIds.includes(event.id)}
              />
            ))}
          </motion.div>

          {visibleCount < events.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleShowMore}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Show More
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

// EventCard Component
const EventCard = ({ event, onDetailsClick, isDisabled }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{ scale: 1.03 }}
    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col cursor-pointer"
  >
    <motion.img
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.3 }}
      src={event.thumbnail}
      alt={event.name}
      className="w-full h-48 object-cover rounded-t-xl"
    />
    <div className="p-6 flex-1 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.name}</h3>
        <p className="text-sm text-gray-600 mb-1">
          {event.category} | {event.date}
        </p>
        <p className="text-sm text-gray-500 mb-1">{event.location}</p>
        <strong className="text-sm text-gray-600 line-clamp-3 mb-3">{event.trinner_name}</strong>
        <p className="text-sm text-gray-600 line-clamp-3 mb-3">{event.description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm font-semibold text-indigo-600">{event.entry_fee}</p>
        <button
          onClick={() => onDetailsClick(event)}
          disabled={isDisabled}
          className={`text-sm px-4 py-2 rounded-md transition-colors ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          {isDisabled ? "Added" : "View Details"}
        </button>
      </div>
    </div>
  </motion.div>
);

export default EventCards;
