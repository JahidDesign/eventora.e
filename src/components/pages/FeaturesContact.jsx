import  { useEffect } from "react";

const sectionsData = [
  {
    image: 'https://i.ibb.co/Q3GXJtpV/campaign-creators-8-F4-EX4-Nw1y-Y-unsplash.jpg',
    Leader: "Emma Thompson – Chief Strategy Officer",
    tag: "#Strategy #Leadership #QuarterlyReview #GoalSetting",
    title: "Vision Forward: Quarterly Strategy Sync",
    description:
      'A high-level meeting focused on aligning company-wide goals, reviewing key metrics, and discussing strategic initiatives for the upcoming quarter. Designed to ensure leadership and teams are aligned on vision, priorities, and execution paths.',
    reverse: false,
  },
  {
    image: 'https://i.ibb.co/TqTt0Gcs/jakob-owens-Dh-S2f0-QO7z4-unsplash.jpg',
    Leader: "Daniel Reed – Head of Operations",
    tag: "#TeamSync #ProgressUpdate #Collaboration #Execution",
    title: "Team Pulse: Align, Act, Achieve",
    description:
      'A collaborative session where departments share progress, identify roadblocks, and realign on shared objectives. The focus is on transparency, accountability, and fostering cross-functional support for faster execution.',
    reverse: true,
  },
  {
    image: 'https://i.ibb.co/dwHHtZjm/tommy-texter-T42j-x-LOqw0-unsplash.jpg',
    Leader: "Sophia Lin – Director of Innovation",
    tag: "#Innovation #Brainstorming #NewIdeas #CreativeThinking",
    title: "Innovation Hub: Ideas Into Action",
    description:
      'A creative and open forum encouraging teams to pitch new ideas, discuss emerging trends, and turn innovative concepts into actionable plans. Perfect for nurturing a culture of innovation and continuous improvement.',
    reverse: false,
  },
];


const Features = () => {
  useEffect(() => {
        document.title = "Eventora | Contact Us";
        const favicon = document.getElementById("favicon");
        if (favicon) {
          favicon.href = "Eventora.png"; 
        }
      }, []);
  return (
    <section className="p-4 lg:p-8 dark:bg-gray-100 dark:text-gray-800">
       <h2 className="text-lg font-semibold text-indigo-600 mb-6 border-l-4 border-indigo-600 pl-2">
          OUR FEATURES
        </h2>
      <div className="container mx-auto space-y-12">
        {sectionsData.map((section, index) => (
          <div
            key={index}
            className={`flex flex-col overflow-hidden rounded-md shadow-sm ${
              section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
            }`}
          >
            <img
              src={section.image}
              alt=""
              className="h-80 dark:bg-gray-500 aspect-video"
            />
            <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
              <span className="text-xs uppercase dark:text-gray-600">{section.tag}</span>
              <strong className="text-2xl my-2  dark:text-gray-600">{section.Leader}</strong>
              <h3 className="text-3xl font-bold">{section.title}</h3>
              <p className="my-6 dark:text-gray-600">{section.description}</p>
              <button type="button" className="self-start">
                Action
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
