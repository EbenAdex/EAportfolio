import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("Sending...");
  setIsSending(true);

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus("Message sent successfully.");
    formRef.current.reset();
  } catch (error) {
    setStatus("Failed to send message. Please try again.");
    console.error(error);
  } finally {
    setIsSending(false);
  }
};

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-tag">Contact</p>
          <h2>Let us build something meaningful.</h2>
          <p className="contact-subtext">
            I am open to frontend opportunities, freelance projects, and
            collaborations. If you have an idea, a role, or a product to build,
            feel free to reach out.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <h3>Email</h3>
              <a href="mailto:ebenadex3008@gmail.com">ebenadex3008@gmail.com</a>
            </div>

            <div className="contact-card">
              <h3>GitHub</h3>
              <a
                href="https://github.com/EbenAdex"
                target="_blank"
                rel="noreferrer"
              >
                github.com/EbenAdex
              </a>
            </div>

            <div className="contact-card">
              <h3>LinkedIn</h3>
              <a
                href="https://linkedin.com/in/ayomiposi-aderibigbe"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/ayomiposi-aderibigbe
              </a>
            </div>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
            />
            <textarea
              name="message"
              placeholder="Tell me about your project or opportunity"
              rows="6"
              required
            ></textarea>

            <button type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {status && (
                <p
                    className={`form-status ${
                    status.toLowerCase().includes("success") ? "success" : "error"
                    }`}
                >
                    {status}
                </p>
                )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;