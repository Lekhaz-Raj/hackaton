import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <Link to="/">Home</Link>
      <Link to="/careers">Careers</Link>
      <Link to="/login">Login</Link>
    </motion.div>
  );
}
