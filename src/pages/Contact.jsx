
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <main className="page contact-page">
      <div className="contact-heading">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>We'd love to hear from you.</h1>
        <p>
          Have a question or suggestion about SkyCast?
          Send us a message using the form below.
        </p>
      </div>

      <div className="contact-layout">
        <section className="contact-info">
          <span className="contact-info-icon">✦</span>
          <h2>Let's talk weather.</h2>
          <p>
            Your feedback helps us make SkyCast a better
            and more useful weather experience.
          </p>

          <div className="contact-info-item">
            <span>☁</span>
            <div>
              <strong>Weather information</strong>
              <small>Explore conditions around the world.</small>
            </div>
          </div>

          <div className="contact-info-item">
            <span>✉</span>
            <div>
              <strong>Questions and feedback</strong>
              <small>Share your thoughts with us.</small>
            </div>
          </div>
        </section>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <p className="form-description">
            Fill in the details below.
          </p>

          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message →</button>
        </form>
      </div>
    </main>
  );
}

export default Contact;
