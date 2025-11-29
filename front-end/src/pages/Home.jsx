import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Home() {
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Ananya, 3rd year CSE",
      text: "This platform helped me understand what a Data Scientist actually does.",
    },
    {
      name: "Rahul, B.Com Graduate",
      text: "The counselling feature clarified which career matches my skills.",
    },
    {
      name: "Sneha, UI/UX Aspirant",
      text: "Loved exploring different design careers in one place.",
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  return (
    <div className="hero">
      {/* Background blobs */}
      <div className="blob blob1" />
      <div className="blob blob2" />

      <div className="hero-inner">
        {/* Animated Heading */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          Career Guidance Platform
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          className="hero-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Explore careers and connect with counsellors.
        </motion.p>

        {/* Get Started Button */}
        <motion.button
          className="btn-main"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/login")}
          style={{
            width: "200px",
            textAlign: "center",
            marginTop: "30px",
          }}
        >
          Get Started
        </motion.button>

        {/* HOW IT WORKS SECTION */}
        <div className="how-it-works">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            How It Works
          </motion.h2>

          <div className="how-steps">
            <motion.div
              className="how-step"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="how-number">1</span>
              <h3>Create your profile</h3>
              <p>Sign up as a student and tell us your interests and skills.</p>
            </motion.div>

            <motion.div
              className="how-step"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="how-number">2</span>
              <h3>Explore career paths</h3>
              <p>Browse our curated list of careers with requirements and scope.</p>
            </motion.div>

            <motion.div
              className="how-step"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <span className="how-number">3</span>
              <h3>Connect with counsellors</h3>
              <p>
                Book a session and get personalised guidance from experts – plus AI
                suggestions.
              </p>
            </motion.div>
          </div>
        </div>

        {/* WHY CHOOSE US and feature cards (you already had this) */}
        <div style={{ marginTop: "40px" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ fontSize: "32px", fontWeight: "700" }}
          >
            Why Choose Us?
          </motion.h2>

          <div className="feature-container">
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3>🔍 Explore Careers</h3>
              <p>Browse 20+ career options with detailed insights.</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3>👨‍🏫 Talk to Counsellors</h3>
              <p>Connect with experts who guide you toward the right path.</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h3>📝 Personalized Advice</h3>
              <p>Get recommendations based on your interests and skills.</p>
            </motion.div>
          </div>
        </div>

        {/* TESTIMONIALS SLIDER */}
        <div className="testimonials">
          <h2>What Students Say</h2>

          <motion.div
            key={activeTestimonial}
            className="testimonial-card"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p>"{testimonials[activeTestimonial].text}"</p>
            <span>- {testimonials[activeTestimonial].name}</span>
          </motion.div>

          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={
                  i === activeTestimonial ? "dot active-dot" : "dot"
                }
                onClick={() => setActiveTestimonial(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
