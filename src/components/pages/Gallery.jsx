import  { useEffect } from "react";
import GalleryBanner from "./GalleryBanner";
import galleryImages from "./galleryData";

const Gallery = () => {
  useEffect(() => {
    document.title = "Eventora | Gallery";
    const favicon = document.getElementById("favicon");
    if (favicon) {
      favicon.href = "Eventora.png";
    }
  }, []);

  return (
    <div>
      <GalleryBanner />
      <section className="py-10 bg-white dark:bg-gray-100 dark:text-gray-900">
        <div className="container mx-auto px-4">
          {/* Grid with no gaps on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 sm:gap-4 md:gap-6 lg:gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`overflow-hidden relative group ${image.className}`}
              >
                <img
                  src={image.src}
                  alt={image.alt || `Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 ease-in-out transform group-hover:scale-105"
                />
                {/* Optional: Overlay or caption */}
                {image.alt && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-sm p-2 text-center">
                    {image.alt}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
