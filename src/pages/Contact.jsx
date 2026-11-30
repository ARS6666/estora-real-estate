
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Buying a property",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      subject: "Buying a property",
      message: "",
    });
  };

  return (
    <div className="es-page">
      <Navbar />

      <main className="es-contact-page">
        <div className="es-contact-heading">
          <span className="es-eyebrow">LET'S CONNECT</span>
          <h1>Start a <em>conversation.</em></h1>
          <p>
            Whether you're searching for a new home or exploring an
            investment, we'd love to hear from you.
          </p>
        </div>

        <div className="es-contact-layout">
          <aside className="es-contact-info">
            <span className="es-eyebrow">GET IN TOUCH</span>
            <h2>We're here to help.</h2>
            <p>
              Tell us what you're looking for. Our team would be happy
              to help you take the next step.
            </p>

            <div className="es-contact-info-item">
              <div><Mail size={19} /></div>
              <span>
                <small>Email us</small>
                hello@estora.com
              </span>
            </div>

            <div className="es-contact-info-item">
              <div><Phone size={19} /></div>
              <span>
                <small>Call us</small>
                +1 (202) 555-0148
              </span>
            </div>

            <div className="es-contact-info-item">
              <div><MapPin size={19} /></div>
              <span>
                <small>Our office</small>
                Beverly Hills, California
              </span>
            </div>

            <div className="es-contact-note">
              ESTORA — Thoughtful spaces. Exceptional living.
            </div>
          </aside>

          <section className="es-contact-form-wrap">
            {submitted ? (
              <div className="es-contact-success">
                <CheckCircle2 size={42} />
                <h2>Thank you for reaching out.</h2>
                <p>
                  Your message has been received in this demo.
                  We'll be happy to connect with you.
                </p>
                <button onClick={() => setSubmitted(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="es-contact-form" onSubmit={handleSubmit}>
                <h2>Send us a message</h2>

                <div className="es-contact-field">
                  <label htmlFor="es-contact-name">Full name</label>
                  <input
                    id="es-contact-name"
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="es-contact-field">
                  <label htmlFor="es-contact-email">Email address</label>
                  <input
                    id="es-contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="es-contact-field">
                  <label htmlFor="es-contact-subject">I'm interested in</label>
                  <select
                    id="es-contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={updateField}
                  >
                    <option>Buying a property</option>
                    <option>Selling a property</option>
                    <option>Property investment</option>
                    <option>General inquiry</option>
                  </select>
                </div>

                <div className="es-contact-field">
                  <label htmlFor="es-contact-message">Your message</label>
                  <textarea
                    id="es-contact-message"
                    name="message"
                    value={form.message}
                    onChange={updateField}
                    placeholder="Tell us a little about what you're looking for..."
                    rows="5"
                    required
                  />
                </div>

                <button className="es-contact-submit" type="submit">
                  Send message <ArrowUpRight size={18} />
                </button>

                <p className="es-contact-disclaimer">
                  Demo form — messages are not sent to a live server.
                </p>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
