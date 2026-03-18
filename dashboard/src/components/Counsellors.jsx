import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Context } from "../main";
import { Navigate } from "react-router-dom";

const Counsellors = () => {
  const [counsellors, setCounsellors] = useState([]);
  const { isAuthenticated } = useContext(Context);
  useEffect(() => {
    const fetchCounsellors = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/user/counsellors`,
          { withCredentials: true }
        );
        setCounsellors(data.counsellors);
      } catch (error) {
        toast.error(error.response.data.message);
      }
    };
    fetchCounsellors();
  }, []);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }
  return (
    <section className="page doctors">
      <h1>COUNSELLORS</h1>
      <div className="banner">
        {counsellors && counsellors.length > 0 ? (
          counsellors.map((element) => {
            return (
              <div className="card">
                <img
                  src={element.counsAvatar && element.counsAvatar.url}
                  alt="doctor avatar"
                />
                <h4>{`${element.firstName} ${element.lastName}`}</h4>
                <div className="details">
                  <p>
                    Email: <span>{element.email}</span>
                  </p>
                  <p>
                    Phone: <span>{element.phone}</span>
                  </p>
                  <p>
                    DOB: <span>{element.dob.substring(0, 10)}</span>
                  </p>
                  <p>
                    Department: <span>{element.counsellorDepartment}</span>
                  </p>
                  <p>
                    PINCODE: <span>{element.pinCode}</span>
                  </p>
                  <p>
                    Gender: <span>{element.gender}</span>
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <h1>No Registered Counsellors Found!</h1>
        )}
      </div>
    </section>
  );
};

export default Counsellors;