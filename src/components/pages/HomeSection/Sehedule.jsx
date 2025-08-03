import { motion } from "framer-motion";

const schedule = [
  {
    day: "DAY 1",
    date: "24 DECEMBER",
    sessions: [
      {
        time: "09:00 AM - 02:00 PM",
        title: "Introducing Material Design",
        description:
          "Material Design is a new design language invented by Google. It's expected to influence the design industry for years. Every designer should be familiar with it.",
        speaker: {
          name: "Sophia Taylor",
          position: "Designer at ",
          company: "Google",
          image: "https://i.ibb.co/DPsCcS7L/angello-pro-ec-H8m-Cm4n-Wk-unsplash.jpg",
        },
      },
      {
        time: "02:00 PM - 05:00 PM",
        title: "Where to Start with Material Design",
      },
      {
        time: "05:00 PM - 08:00 PM",
        title: "Material Design for Website",
      },
    ],
  },
  {
    day: "DAY 2",
    date: "25 DECEMBER",
    sessions: [],
  },
  {
    day: "DAY 3",
    date: "26 DECEMBER",
    sessions: [],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function EventSchedule() {
  return (
    <div className="bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-lg font-semibold text-indigo-600 mb-6 border-l-4 border-indigo-600 pl-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          OUR SCHEDULE
        </motion.h2>

        {/* Table Header */}
        <motion.div
          className="hidden md:grid grid-cols-12 bg-indigo-600 text-white text-sm font-semibold py-3 px-4 rounded-t"
          initial="hidden"
          animate="show"
          variants={fadeInUp}
        >
          <div className="col-span-3">Date</div>
          <div className="col-span-3">Time</div>
          <div className="col-span-6">Session Title</div>
        </motion.div>

        <div className="flex flex-col md:flex-row bg-white rounded-b shadow overflow-hidden">
          {/* Sidebar */}
          <motion.div
            className="bg-indigo-600 text-white w-full md:w-1/4"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {schedule.map((item, index) => (
              <motion.div
                key={index}
                className="p-4 border-b border-indigo-500"
                variants={fadeInUp}
                initial="hidden"
                animate="show"
                custom={index}
              >
                <h3 className="text-xl font-bold">{item.day}</h3>
                <p className="text-sm">{item.date}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Sessions */}
          <div className="w-full md:w-3/4">
            {schedule[0].sessions.map((session, index) => (
              <motion.div
                key={index}
                className="flex flex-col md:grid md:grid-cols-12 gap-4 p-6 border-b border-gray-200 hover:bg-gray-50 transition-all duration-300"
                variants={fadeInUp}
                initial="hidden"
                animate="show"
                custom={index}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-sm text-gray-600 col-span-3">
                  {schedule[0].date}
                </div>
                <div className="text-sm text-gray-600 col-span-3">
                  {session.time}
                </div>
                <div className="col-span-6">
                  <h4 className="text-base font-semibold text-black mb-1">
                    {session.title}
                  </h4>

                  {session.speaker && (
                    <div className="flex flex-col sm:flex-row gap-4 mt-2">
                      <motion.img
                        src={session.speaker.image}
                        alt={session.speaker.name}
                        className="w-20 h-20 rounded object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />
                      <div className="text-sm text-gray-700">
                        <p className="mb-1">{session.description}</p>
                        <p>
                          <strong>WITH:</strong>{" "}
                          <span className="font-bold text-black">
                            {session.speaker.name}
                          </span>
                          , {session.speaker.position}
                          <a
                            href="https://google.com"
                            target="_blank"
                            rel="noreferrer"
                            className="text-black font-medium"
                          >
                            {session.speaker.company}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
