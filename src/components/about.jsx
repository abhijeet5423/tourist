import { FaGlobeAsia, FaRegSmileBeam, FaRoute } from "react-icons/fa";
import "./styles/About.css";

export default function About() {
  return (
    <section id="about" className="about-section">

      {/* Top Small Heading */}
    

      <div className="about-left">
        <h2 className="about-heading">Discover the World with Confidence</h2>

        <p className="about-subtitle">
          Your journey begins the moment you dream of a destination — we make
          it unforgettable.
        </p>

        <p className="about-description">
          At TravelXplore, we craft personalized travel experiences designed
          to inspire, excite, and connect you with the world. Whether you're 
          seeking adventure, culture, luxury, or relaxation — we guide you 
          every step of the way.
        </p>

        <div className="about-features">
          <div className="feature">
            <FaGlobeAsia className="feature-icon" />
            <span>Worldwide Destinations</span>
          </div>

          <div className="feature">
            <FaRoute className="feature-icon" />
            <span>Custom Travel Plans</span>
          </div>

          <div className="feature">
            <FaRegSmileBeam className="feature-icon" />
            <span>Hassle-Free Experience</span>
          </div>
        </div>
      </div>

      <div className="about-right">
        <img
          src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
          alt="Travel"
          className="about-img"
        />
      </div>
    </section>
  );
}
