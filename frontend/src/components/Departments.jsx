import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";

const Departments = () => {
  const departmentsArray = [
    {
      name: "Addiction Counseling",
      imageUrl: "/departments/Addiction_Counseling.png",
    },
    {
      name: "Anger Management Counseling",
      imageUrl: "/departments/Anger_Management_Counseling.png",
    },
    {
      name: "Anxiety & Stress Counseling",
      imageUrl: "/departments/Anxiety_and_Stress_Counseling.png",
    },
    {
      name: "Career & Academic Counseling",
      imageUrl: "/departments/Career_and_Academic_Counseling.png",
    },
    {
      name: "Child & Adolescent Counseling",
      imageUrl: "/departments/Child_and_Adolescent_Counseling.png",
    },
    {
      name: "Depression Counseling",
      imageUrl: "/departments/Depression_Counseling.png",
    },
    {
      name: "Family Counseling",
      imageUrl: "/departments/Family_Counseling.png",
    },
    {
      name: "Relationship & Marriage Counseling",
      imageUrl: "/departments/Relationship_and_Marriage_Counseling.png",
    },
    {
      name: "Trauma & PTSD Counseling",
      imageUrl: "/departments/Trauma_and_PTSD_Counseling.png",
    },
  ];

  return (
    <div className="container departments">
      <h2>Departments</h2>

      <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={5}
          navigation
          loop={false}                 // ❌ remove loop (VERY IMPORTANT)
          slidesPerGroup={1}           // ✅ move 1 card at a time
          speed={500}
          grabCursor={true}

          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
        {departmentsArray.map((depart, index) => (
          <SwiperSlide key={index}>
            <div className="card">
              <div className="depart-name">{depart.name}</div>
              <img src={depart.imageUrl} alt={depart.name} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Departments;