import React from "react";

const Biography = ({ imageUrl }) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="who we are" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>

          <p>
            We are a passionate team of developers dedicated to building modern,
            user-friendly web applications that solve real-world problems. Our
            goal is to create platforms that are not only functional but also
            accessible and impactful for users from all backgrounds.
          </p>

          <p>
            This project is developed using the MERN stack (MongoDB, Express,
            React, and Node.js), allowing us to build a fast, scalable, and
            dynamic application. We focus on clean design, efficient backend
            logic, and smooth user experience.
          </p>

          <p>
            Our platform is designed to simplify processes like appointment
            booking, user management, and service access. We aim to make
            technology helpful in everyday life, especially in areas like
            healthcare and assistance services.
          </p>

          <p>
            Beyond coding, we value teamwork, creativity, and innovation. We are
            always exploring new ideas and technologies to make our applications
            better and more efficient.
          </p>

          <p>Building solutions. Solving problems. Growing every day.</p>
        </div>
      </div>
    </>
  );
};

export default Biography;