import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";

const AppointmentForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [department, setDepartment] = useState("Pediatrics");
  const [counsellorFirstName, setCounsellorFirstName] = useState("");
  const [counsellorLastName, setCounsellorLastName] = useState("");
  const [address, setAddress] = useState("");
  const [hasVisited, setHasVisited] = useState(false);

  const departmentsArray = [
  "Anxiety & Stress Counseling",
  "Depression Counseling",
  "Relationship & Marriage Counseling",
  "Career & Academic Counseling",
  "Trauma & PTSD Counseling",
  "Addiction Counseling",
  "Family Counseling",
  "Child & Adolescent Counseling",
  "Anger Management Counseling"
];

  const [counsellors, setCounsellors] = useState([]);
  useEffect(() => {
    const fetchCounsellors = async () => {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/user/doctors`,
        { withCredentials: true }
      );
      setCounsellors(data.counsellors);
      console.log(data.counsellors);
    };
    fetchCounsellors();
  }, []);
  const handleAppointment = async (e) => {
    e.preventDefault();
    try {
      const hasVisitedBool = Boolean(hasVisited);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/appointment/post`,
        {
          firstName,
          lastName,
          email,
          phone,
          pinCode,
          dob,
          gender,
          appointment_date: appointmentDate,
          department,
          counsellor_firstNamee: counsellorFirstName,
          counsellor_lastName: counsellorLastName,
          hasVisited: hasVisitedBool,
          address,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success(data.message);
      setFirstName(""),
        setLastName(""),
        setEmail(""),
        setPhone(""),
        setNic(""),
        setDob(""),
        setGender(""),
        setAppointmentDate(""),
        setDepartment(""),
        setCounsellorFirstName(""),
        setCounsellorLastName(""),
        setHasVisited(""),
        setAddress("");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      <div className="container form-component appointment-form">
        <h2>Appointment</h2>
        <form onSubmit={handleAppointment}>
          <div>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="number"
              placeholder="Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="PINCODE"
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
            />
            <input
              type="date"
              placeholder="Date of Birth"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>
          <div>
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <input
              type="date"
              placeholder="Appointment Date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
            />
          </div>
          <div>
            <select
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setCounsellorFirstName("");
                setCounsellorLastName("");
              }}
            >
              {departmentsArray.map((depart, index) => {
                return (
                  <option value={depart} key={index}>
                    {depart}
                  </option>
                );
              })}
            </select>
            <select
              value={JSON.stringify({
                firstName: counsellorFirstName,
                lastName: counsellorLastName,
              })}
              onChange={(e) => {
                const { firstName, lastName } = JSON.parse(e.target.value);
                setCounsellorFirstName(firstName);
                setCounsellorLastName(lastName);
              }}
              disabled={!department}
            >
              <option value="">Select Counsellor</option>
              {counsellors
                .filter((counsellor) => counsellor.counsellorDepartment === department)
                .map((counsellor, index) => (
                  <option
                    key={index}
                    value={JSON.stringify({
                      firstName: counsellor.firstName,
                      lastName: counsellor.lastName,
                    })}
                  >
                    {counsellor.firstName} {counsellor.lastName}
                  </option>
                ))}
            </select>
          </div>
          <textarea
            rows="10"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
          />
          <div
            style={{
              gap: "10px",
              justifyContent: "flex-end",
              flexDirection: "row",
            }}
          >
            <p style={{ marginBottom: 0 }}>Have you visited before?</p>
            <input
              type="checkbox"
              checked={hasVisited}
              onChange={(e) => setHasVisited(e.target.checked)}
              style={{ flex: "none", width: "25px" }}
            />
          </div>
          <button style={{ margin: "0 auto" }}>GET APPOINTMENT</button>
        </form>
      </div>
    </>
  );
};

export default AppointmentForm;