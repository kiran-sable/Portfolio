import React from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-left">

          <span className="section-tag">
            CONTACT
          </span>

          <h2>Let's Work Together</h2>

          <p>
            Have a project in mind or looking for a Java Full Stack Developer?
            Feel free to reach out. I'm always open to discussing new
            opportunities and collaborations.
          </p>

          <div className="contact-info">

            <div className="info">
              <FaEnvelope />
              <span>kiranshinde0307@gmail.com</span>
            </div>

            <div className="info">
              <FaPhoneAlt />
              <span>+91 XXXXXXXXXX</span>
            </div>

            <div className="info">
              <FaMapMarkerAlt />
              <span>Pune, Maharashtra</span>
            </div>

          </div>

        </div>

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;