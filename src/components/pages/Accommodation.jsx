import { useEffect } from 'react';
import ProductGrid from './productPrice'
import AccommodationBanner from './AccommodationBanner'
const Accommodation = () => {
    useEffect(() => {
        document.title = "Eventora | Accommodation";

        const favicon = document.getElementById("favicon");
        if (favicon) {
            favicon.href = "Eventora.png";
        }
    }, []);

    return (
        <div>
          <AccommodationBanner></AccommodationBanner>
            <ProductGrid></ProductGrid>
        </div>
    );
};

export default Accommodation;
