import React from 'react' 
import "./styles/home.css"
import { GrLocation } from "react-icons/gr";
import mainvideo from "../assets/mainvideo.mp4"

const home = () => {
  return (
    <section className='home'>
      <video src={mainvideo} autoPlay loop muted type="video/mp4"></video>
      <div className='homeContent container'>
        <div className='textDiv'>
            <span className='smallText'>Our Packages</span>
            <h1 className='homeTitle'>Search Your Holiday</h1>
        </div>

        <div className="cardDiv grid">

          {/* Destination Input */}
          <div className="destinationInput">
            <label htmlFor="city">Search destination:</label>
            <div className="input flex">
              <input
                type="text"
                placeholder="Enter name here..."
                id="city"
                name="city"
              />
              <GrLocation className="icon" />
            </div>
          </div>

          {/* Example of more fields */}
          <div className="dateInput">
            <label htmlFor="date">Select Date:</label>
            <div className="input flex">
              <input type="date" />
            </div>
          </div>

          <div className="priceInput">
            <div className='label_totoal flex'>
              <label htmlFor="price">Max Price:</label>
              <h3 className='total'> $5000</h3>
            </div>
            <div className="input flex">
              <input type="range" min="1000" max="5000" />
            </div>
          </div>

        </div>

        {/* ⭐ More Filters Button placed below the card */}
        <button className="moreFiltersBtn">More Filters</button>

      </div>
    </section>
  )
}

export default home
