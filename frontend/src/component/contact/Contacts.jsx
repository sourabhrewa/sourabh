import React from "react";
import { useState } from "react";
import "./Contact.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Contacts() {

  const navigate = useNavigate();

  const [contactData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post("/send", contactData);

      alert("Message sent successfully ✅");

      navigate("/");

    } catch (error) {

      alert("Error sending message ❌");

      console.error(error);

    }

  };

  return (

    <section className="contact-container">

      <h2 className="contact-heading">Contact Me</h2>

      <div className="contact-wrapper">

        {/* LEFT SIDE */}

        <div className="contact-info">

          <h3 className="contact-head">Get in touch</h3>

          <p>
            Feel free to reach out for collaborations or just a friendly hello 👋
          </p>

          <div className="info-item">
            <FaPhoneAlt /> +91 8949712198
          </div>

          <div className="info-item">
            <FaEnvelope /> sourabhsinghgsc@gmail.com
          </div>

          <div className="info-item">
            <FaMapMarkerAlt /> Rewa, Madhya Pradesh, India
          </div>

        </div>


        {/* RIGHT SIDE FORM */}

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>

  );
}

export default Contacts;