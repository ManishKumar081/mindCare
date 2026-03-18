import React from "react";

const Hero = ({ title, imageUrl }) => {
  return (
    <>
      <div className="hero container">
        <div className="banner">
          <h1>{title}</h1>
          <p>
            MindCare is a modern online counseling platform dedicated to providing accessible mental health support with compassion and expertise. Our network of experienced counselors across India is committed to delivering personalized guidance tailored to each individual's needs. At MindCare, we prioritize your emotional well-being, ensuring a safe, supportive, and confidential space to help you navigate stress, anxiety, and life's challenges on your journey toward better mental health.
          </p>
        </div>
        <div className="banner">
          <img src={imageUrl} alt="hero" className="animated-image" />
          <span>
            <img src="/Vector.png" alt="vector" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;