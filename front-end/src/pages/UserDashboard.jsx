import { motion } from "framer-motion";

export default function UserDashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>User Menu</h2>

        <div className="sidebar-item">Dashboard</div>
        <div className="sidebar-item">Career Paths</div>
        <div className="sidebar-item">Counsellors</div>
        <div className="sidebar-item">My Bookings</div>
        <div className="sidebar-item">Settings</div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <h1>Welcome User 👋</h1>
        <p>Here are some quick actions and recommendations for you.</p>

        {/* Cards Section */}
        <div className="dashboard-cards">

          <motion.div
            className="dashboard-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3>Career Recommendations</h3>
            <p>Explore careers based on your interests.</p>
          </motion.div>

          <motion.div
            className="dashboard-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3>Book Counsellor</h3>
            <p>Schedule sessions with expert counsellors.</p>
          </motion.div>

          <motion.div
            className="dashboard-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3>View Saved Careers</h3>
            <p>Your bookmarked career paths.</p>
          </motion.div>

        </div>

        {/* Table Example */}
        <div className="table-box">
          <h3>Your Recent Activity</h3>
          <table>
            <thead>
              <tr>
                <th>Activity</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Viewed Data Science Career</td>
                <td>Jan 15, 2025</td>
              </tr>
              <tr>
                <td>Booked a Counsellor</td>
                <td>Jan 13, 2025</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
