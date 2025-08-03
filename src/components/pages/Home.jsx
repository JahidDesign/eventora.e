import  { useEffect } from "react";
import Carousel from "./Carousel "
import AboutTheEvent from "./AboutTheEvent"
import EventCards from "./HomeSection/cardsection"
import EventSchedule from './HomeSection/Sehedule'
import TestimonialSection from'./HomeSection/Testimonial'
const Home = () => {
  useEffect(() => {
      document.title = "Eventora | Home";
      const favicon = document.getElementById("favicon");
      if (favicon) {
        favicon.href = "Eventora.png"; 
      }
    }, []);
    return (
        <div className="dark:bg-white">
          <Carousel></Carousel>
          <AboutTheEvent />
          <EventCards></EventCards>
          <EventSchedule></EventSchedule>
          <TestimonialSection></TestimonialSection>
      </div>
    )
  }
  
  export default Home
  