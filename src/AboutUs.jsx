import React from 'react';

function AboutUs() {
  return (
    <section className="about-us-container" aria-label="About Paradise Nursery">
      <h2 className="about-us-heading">Welcome to Paradise Nursery</h2>
      <p className="about-us-intro">
        At Paradise Nursery, we are passionate about bringing the timeless beauty and
        restorative calm of nature into everyday living spaces. From vibrant tropical
        foliage to fragrant culinary herbs and resilient succulents, every plant in our
        greenhouse is nurtured with care before it reaches your doorstep.
      </p>

      <div className="about-us-grid">
        <div className="about-us-card">
          <h3>Our Mission &amp; Vision</h3>
          <p>
            Our mission is to make indoor gardening effortless, inspiring, and accessible
            for every home and workspace. We envision greener cities and calmer interiors
            where thoughtfully cultivated houseplants foster mindfulness, wellness, and
            everyday joy.
          </p>
        </div>

        <div className="about-us-card">
          <h3>Curated Indoor Plants</h3>
          <p>
            We specialize in thriving indoor varieties—including natural air-purifying
            foliage, aromatic botanicals, and low-maintenance succulents—handpicked for
            resilience, vibrant color, and adaptability to indoor light conditions.
          </p>
        </div>

        <div className="about-us-card">
          <h3>Sustainability &amp; Care</h3>
          <p>
            We partner with eco-conscious growers, prioritize organic potting media and
            recyclable packaging, and back every order with expert plant care guidance
            and a 100% customer satisfaction commitment.
          </p>
        </div>

        <div className="about-us-card">
          <h3>Why Keep Houseplants?</h3>
          <p>
            Houseplants naturally refresh indoor air, boost focus and creativity, soften
            living environments, and reduce daily stress—turning any room into a living
            sanctuary where green truly meets serenity.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
