import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-us-container">
      <h2>About Paradise Nursery</h2>
      <div className="about-us-content">
        <p>
          Welcome to <strong>Paradise Nursery</strong>, your premier destination
          for beautiful, healthy houseplants. Founded with a passion for
          bringing nature indoors, we have been cultivating joy and greenery
          since 2020.
        </p>
        <p>
          At Paradise Nursery, we believe that every home deserves a touch of
          nature. Our carefully curated collection of plants ranges from
          easy-care succulents to lush tropical foliage, ensuring there is a
          perfect plant for every space and every level of gardening experience.
        </p>
        <p>
          Our mission is to make plant ownership accessible, enjoyable, and
          rewarding. Each plant in our collection is grown with care, and our
          team of experienced horticulturists ensures that every plant arrives
          healthy and ready to thrive in its new home.
        </p>
        <div className="about-us-values">
          <div className="value-card">
            <h3>🌱 Quality</h3>
            <p>Every plant is hand-selected and nurtured to perfection.</p>
          </div>
          <div className="value-card">
            <h3>🌿 Sustainability</h3>
            <p>We use eco-friendly practices in all our growing processes.</p>
          </div>
          <div className="value-card">
            <h3>💚 Community</h3>
            <p>
              Building a community of plant lovers, one green thumb at a time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
