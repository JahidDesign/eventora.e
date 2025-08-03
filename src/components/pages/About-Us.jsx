import  { useEffect, useState } from 'react';
import AboutsBanner from'./aboutsBanner'
const AboutUs = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        document.title = "Eventora | About Us";
        const favicon = document.getElementById("favicon");
        if (favicon) {
            favicon.href = "Eventora.png";
        }

        fetch('aboutData.json')
            .then(response => response.json())
            .then(data => setData(data))
            .catch(error => console.error("Error fetching data:", error));
    }, []);

    if (!data) {
        return <div className="text-center text-xl text-gray-600 py-20">Loading...</div>;
    }

    return (
        <div>
            <AboutsBanner></AboutsBanner>
        
        <div className="bg-gray-50 py-16">
            <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between gap-12">
                    {/* Image Section */}
                    <div className="sm:w-1/2 text-center sm:text-left">
                        <img
                            src={data.image}
                            alt="About Eventora"
                            className="w-full sm:w-96 h-auto object-cover mx-auto sm:mx-0 rounded-lg shadow-lg"
                        />
                    </div>

                    {/* Text Section */}
                    <div className="sm:w-1/2">
                        <div className="text-center sm:text-left">
                            <span className="text-indigo-600 uppercase text-lg font-semibold tracking-wider">About Us</span>
                            <h2 className="my-4 text-3xl sm:text-4xl font-bold text-gray-900">{data.aboutTitle}</h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                {data.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
};

export default AboutUs;
