import  { Component } from 'react';
import SpeakersSection from './speakersSection/speakersBanner';
import DoubleTestimonialCards from './speakersSection/SpeakersCard';
import AnimatedCardGrid from './speakersSection/SpeakersCards';

class Speakers extends Component {
    componentDidMount() {
        document.title = "Eventora | Speakers";
        const favicon = document.getElementById("favicon");
        if (favicon) {
            favicon.href = "Eventora.png";
        }
    }

    render() {
        return (
            <div>
                <SpeakersSection />
                <DoubleTestimonialCards />
                <AnimatedCardGrid />
            </div>
        );
    }
}

export default Speakers;
