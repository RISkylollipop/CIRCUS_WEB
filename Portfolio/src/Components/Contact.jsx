import { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import styles from "./contact.module.css";

const BASE_URL = import.meta.env.VITE_BASE_URL
export const ContactCard = ({ onClose }) => {
  const [formData, setFormData] = useState({
    email: "",
    contact: "",
    project: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async () => {
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!formData.project.trim()) {
      setError("Please describe your project");
      return;
    }

    try {
      setLoading(true);
      console.log(BASE_URL);
      
      const res = await fetch(`${BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.status === 200) {
        setSuccess("Message sent! I'll get back to you soon.");
        setFormData({ email: "", contact: "", project: "" });
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className={styles.cardHeader}>
          <div className={styles.iconCircle}>
            <FaEnvelope size={20} />
          </div>
          <div>
            <p className={styles.cardTitle}>Let's work together</p>
            <p className={styles.cardSub}>Describe your project and I'll get back to you</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.divider} />

        {/* Form */}
        <div className={styles.form}>

          {success && <p className={styles.successMsg}>{success}</p>}
          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.field}>
            <label>Your email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className={styles.field}>
            <label>Where can I reach you? <br />
            Whatsapp: 08012345678, Twitter: @handle, LinkedIn: @username</label>
            <input
              type="text"
              name="contact"
              placeholder="LinkedIn, Twitter, WhatsApp..."
              value={formData.contact}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className={styles.field}>
            <label>Tell me about your project</label>
            <textarea
              name="project"
              placeholder="Describe what you want to build, your timeline, and budget if applicable..."
              value={formData.project}
              onChange={handleChange}
              rows={5}
            />
          </div>

          <button
            className={styles.sendBtn}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send message"}
          </button>

        </div>
      </div>
    </div>
  );
};