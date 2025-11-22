import React, { useEffect, useRef } from "react";
import "./styles/mains.css";
import { FaLocationArrow, FaStar, FaDollarSign, FaInfoCircle } from "react-icons/fa";

const Data = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=600",
    destTitle: "Eiffel Tower",
    location: "Paris, France",
    grade: "Cultural",
    fees: "$700",
    description:
      "The Eiffel Tower is one of the most famous landmarks in the world, offering stunning views of Paris.",
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
    destTitle: "Bali Beaches",
    location: "Bali, Indonesia",
    grade: "Tropical",
    fees: "$850",
    description:
      "Bali is known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs.",
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
    destTitle: "Santorini",
    location: "Greece",
    grade: "Romantic",
    fees: "$900",
    description:
      "Santorini is famous for its white-washed buildings, blue domes, and incredible sunsets over the Aegean Sea.",
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600",
    destTitle: "Mount Fuji",
    location: "Japan",
    grade: "Adventure",
    fees: "$650",
    description:
      "Mount Fuji is the highest volcano in Japan, offering breathtaking views and an unforgettable climbing experience.",
  },
  {
    id: 5,
    imgSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600",
    destTitle: "Grand Canyon",
    location: "USA",
    grade: "Natural Wonder",
    fees: "$750",
    description:
      "Grand Canyon is one of the most breathtaking natural wonders of the world, with vast landscapes and unique formations.",
  },
  {
    id: 6,
    imgSrc: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600",
    destTitle: "Venice Canals",
    location: "Italy",
    grade: "Romantic",
    fees: "$820",
    description:
      "Venice is famous for its beautiful canals, gondola rides, and rich architectural heritage.",
  },
  {
    id: 7,
    imgSrc: "https://images.unsplash.com/photo-1533577116850-9cc66cad8a9b?w=600",
    destTitle: "Machu Picchu",
    location: "Peru",
    grade: "Historic",
    fees: "$880",
    description:
      "Machu Picchu is a 15th-century Inca citadel located in the Andes Mountains, known for its stunning views.",
  },
  {
    id: 8,
    imgSrc: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
    destTitle: "Swiss Alps",
    location: "Switzerland",
    grade: "Adventure",
    fees: "$950",
    description:
      "The Swiss Alps are known for skiing, scenic landscapes, and mountain villages that attract travelers year-round.",
  },
   {
    id: 9,
    imgSrc: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    destTitle: "Dubai Skyline",
    location: "Dubai, UAE",
    grade: "Luxury",
    fees: "$980",
    description:
      "Dubai is renowned for its ultramodern architecture, luxury shopping, and vibrant nightlife centered around the iconic Burj Khalifa.",
  },
];

const Main = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    let scrollAmount = 0;

    const scrollStep = 1; // speed
    const delay = 15; // smoothness

    const scrollInterval = setInterval(() => {
      if (carousel) {
        if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
          scrollAmount = 0;
        } else {
          scrollAmount += scrollStep;
        }
        carousel.scrollTo({
          left: scrollAmount,
          behavior: "smooth",
        });
      }
    }, delay);

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <section className="main">
      <div className="secTitle">
        <h3 className="title">Most visited destinations</h3>
      </div>

      <div className="sectionContainer">
        <div className="carouselWrapper">
          <div className="carousel" ref={carouselRef}>
            {Data.map(({ id, imgSrc, destTitle, location, grade, fees, description }) => (
              <div key={id} className="singleDestination">
                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">
                  <h4 className="destTitle">{destTitle}</h4>

                  <span className="location flex">
                    <FaLocationArrow className="icon" /> {location}
                  </span>

                  <div className="details flex">
                    <span className="grade flex">
                      <FaStar className="icon star" /> {grade}
                    </span>
                    <span className="fees flex">
                      <FaDollarSign className="icon" /> {fees}
                    </span>
                  </div>

                  <div className="desc">
                    <p>{description}</p>
                  </div>

                  <button className="btn flex">
                    DETAILS <FaInfoCircle className="icon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
