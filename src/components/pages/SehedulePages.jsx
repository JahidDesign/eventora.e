import { useEffect } from 'react';
import HeroSection from '../pages/SeheduleSection/SeheduleBanner';
import EventSchedule from '../pages/HomeSection/Sehedule';

const ScheduleBD = () => {
  useEffect(() => {
    document.title = "Eventora | Schedule";
    const favicon = document.getElementById("favicon");
    if (favicon) {
      favicon.href = "Eventora.png";
    }
  }, []);

  return (
    <div>
      <HeroSection />
      <EventSchedule />
    </div>
  );
};

export default ScheduleBD;
