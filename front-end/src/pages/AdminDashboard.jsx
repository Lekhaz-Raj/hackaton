// src/pages/AdminDashboard.jsx
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

import EditCareerModal from "../components/EditCareerModal";
import "./admin.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

// Backend careers API
const API_URL = "http://localhost:5000/api/careers";

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  // ----- Careers / CRUD state -----
  const [careers, setCareers] = useState([]);
  const [loadingCareers, setLoadingCareers] = useState(false);

  const [title, setTitle] = useState("");
  const [field, setField] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterField, setFilterField] = useState("all");
  const [sortBy, setSortBy] = useState("created");

  const [editingCareer, setEditingCareer] = useState(null);

  // ----- Dummy data for other sections -----
  const counsellorRequests = [
    {
      id: 1,
      name: "Dr. Anil Kumar",
      expertise: "Overseas Education",
      experience: "8 years",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Singh",
      expertise: "IT Careers",
      experience: "5 years",
      status: "Approved",
    },
    {
      id: 3,
      name: "Rahul Nair",
      expertise: "Finance & MBA",
      experience: "10 years",
      status: "Rejected",
    },
  ];

  const userActivity = [
    {
      id: 1,
      user: "Akash",
      role: "Student",
      action: "Booked counselling slot",
      time: "Today, 10:30 AM",
    },
    {
      id: 2,
      user: "Ritika",
      role: "Student",
      action: "Viewed Cybersecurity career",
      time: "Today, 09:40 AM",
    },
    {
      id: 3,
      user: "John (Counsellor)",
      role: "Counsellor",
      action: "Completed session",
      time: "Yesterday, 06:00 PM",
    },
    {
      id: 4,
      user: "Meera",
      role: "Student",
      action: "Saved Data Scientist as favourite",
      time: "Yesterday, 02:15 PM",
    },
  ];

  const aiInsights = [
    "Students are exploring Data & AI 34% more this week.",
    "3rd-year students are 1.8x more likely to book a counsellor.",
    "Most viewed domain this week: Cybersecurity & Network Security.",
    "Demand for full-stack skills is trending up by 22%.",
    "Morning slots (9–11 AM) are booked fastest by students.",
  ];
  const activeInsight = aiInsights[0];

  // ----- Fetch careers on load -----
  const fetchCareers = async () => {
    try {
      setLoadingCareers(true);
      const res = await fetch(API_URL);
      const data = await res.json();

      if (data.success) {
        setCareers(data.careers || []);
      } else {
        toast.error(data.msg || "Failed to load careers");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while loading careers");
    } finally {
      setLoadingCareers(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  // ----- Derived careers list with search / filter / sort -----
  const filteredCareers = useMemo(() => {
    let list = [...careers];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(term) ||
          c.field.toLowerCase().includes(term) ||
          (c.skills || []).join(", ").toLowerCase().includes(term)
      );
    }

    if (filterField !== "all") {
      list = list.filter((c) => c.field.toLowerCase().includes(filterField));
    }

    if (sortBy === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "salary") {
      list.sort((a, b) => (a.salaryRange || "").localeCompare(b.salaryRange || ""));
    } else {
      // createdAt (newest first)
      list.sort(
        (a, b) =>
          new Date(b.createdAt || b._id?.toString().slice(0, 8)) -
          new Date(a.createdAt || a._id?.toString().slice(0, 8))
      );
    }

    return list;
  }, [careers, searchTerm, filterField, sortBy]);

  // ----- Add career -----
  const handleAddCareer = async () => {
    if (!title.trim() || !field.trim()) {
      toast.warn("Please fill at least Title and Field");
      return;
    }

    try {
      setSubmitting(true);
      const token = localStorage.getItem("token");

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          title,
          field,
          salaryRange,
          skills: skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          education,
          description,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        toast.error(data.msg || "Failed to add career");
        return;
      }

      toast.success("Career added");
      setCareers((prev) => [data.career, ...prev]);

      // Reset form
      setTitle("");
      setField("");
      setSalaryRange("");
      setSkills("");
      setEducation("");
      setDescription("");
    } catch (err) {
      console.error(err);
      toast.error("Server error while adding career");
    } finally {
      setSubmitting(false);
    }
  };

  // ----- Update career -----
  const handleUpdateCareer = async (updatedFields) => {
    if (!editingCareer) return;
    const id = editingCareer._id;

    try {
      setSubmitting(true);
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          ...updatedFields,
          skills: updatedFields.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });

      const data = await res.json();
      if (!data.success) {
        toast.error(data.msg || "Failed to update career");
        return;
      }

      toast.success("Career updated");
      setCareers((prev) =>
        prev.map((c) => (c._id === id ? data.career : c))
      );
      setEditingCareer(null);
    } catch (err) {
      console.error(err);
      toast.error("Server error while updating career");
    } finally {
      setSubmitting(false);
    }
  };

  // ----- Delete career -----
  const handleDeleteCareer = async (id) => {
    const sure = window.confirm("Delete this career?");
    if (!sure) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const data = await res.json();
      if (!data.success) {
        toast.error(data.msg || "Failed to delete career");
        return;
      }

      toast.success("Career deleted");
      setCareers((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Server error while deleting career");
    }
  };

  // ----- Dashboard charts data (static / demo) -----
  const userGrowthData = {
    labels: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"],
    datasets: [
      {
        label: "Active Users",
        data: [40, 75, 110, 150, 210, 260],
        borderColor: "#2b78ff",
        backgroundColor: "rgba(43, 120, 255, 0.15)",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const careerClicksData = {
    labels: ["Software Eng", "Data Scientist", "UI/UX", "AI Eng", "Security"],
    datasets: [
      {
        label: "Profile Views",
        data: [120, 95, 80, 140, 60],
        backgroundColor: ["#2b78ff", "#ff7a45", "#52c41a", "#722ed1", "#faad14"],
      },
    ],
  };

  const userSegmentData = {
    labels: ["B.Tech", "B.Com / BBA", "Arts", "Diploma", "Others"],
    datasets: [
      {
        data: [45, 20, 10, 15, 10],
        backgroundColor: ["#2b78ff", "#13c2c2", "#fa8c16", "#eb2f96", "#52c41a"],
      },
    ],
  };

  // ----- Section renderers -----

  const renderDashboard = () => {
    const totalUsers = 1248; // demo
    const totalSessions = 326;
    const totalAiRecs = 742;
    const totalCareers = careers.length;

    return (
      <>
        <div className="dashboard-header">
          <div>
            <h1>Welcome Admin 🔧</h1>
            <p>Monitor platform performance and understand how students use it.</p>
          </div>
        </div>

        {/* KPI cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <h3>Total Users</h3>
            <p className="kpi-value">{totalUsers}</p>
            <span className="kpi-trend up">▲ +18% this month</span>
          </div>

          <div className="kpi-card">
            <h3>Counselling Sessions</h3>
            <p className="kpi-value">{totalSessions}</p>
            <span className="kpi-trend up">▲ +9% vs last month</span>
          </div>

          <div className="kpi-card">
            <h3>AI Recommendations</h3>
            <p className="kpi-value">{totalAiRecs}</p>
            <span className="kpi-trend">⚡ Powered by AI</span>
          </div>

          <div className="kpi-card">
            <h3>Careers in System</h3>
            <p className="kpi-value">{totalCareers}</p>
            <span className="kpi-trend">📁 Managed by Admin</span>
          </div>
        </div>

        {/* Charts + AI insights */}
        <div className="charts-grid">
          <div className="chart-card">
            <h3>User Growth</h3>
            <Line
              data={userGrowthData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#f0f0f0" } },
                },
              }}
            />
          </div>

          <div className="chart-card">
            <h3>Top Career Interests</h3>
            <Bar
              data={careerClicksData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#f0f0f0" } },
                },
              }}
            />
          </div>

          <div className="chart-card">
            <h3>User Segments</h3>
            <Doughnut
              data={userSegmentData}
              options={{
                plugins: {
                  legend: {
                    position: "bottom",
                    labels: { boxWidth: 12 },
                  },
                },
              }}
            />
          </div>

          <div className="ai-insights-card">
            <div className="ai-pill">AI Insight</div>
            <h3>Smart Observations</h3>
            <p>{activeInsight}</p>
            <ul>
              <li>Use this data to plan new counsellor slots.</li>
              <li>Promote trending careers on the homepage.</li>
              <li>Monitor spikes in interest to add more content.</li>
            </ul>
          </div>
        </div>

        {/* Recent activity */}
        <div className="table-box" style={{ marginTop: "30px" }}>
          <h3>Recent User Logs</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {userActivity.slice(0, 4).map((log) => (
                <tr key={log.id}>
                  <td>{log.user}</td>
                  <td>{log.action}</td>
                  <td>{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  const renderManageCareers = () => (
    <>
      <div className="dashboard-header">
        <div>
          <h1>Manage Careers</h1>
          <p>Add new career paths and manage the existing ones.</p>
        </div>
      </div>

      {/* Search / filter / sort */}
      <div className="career-toolbar">
        <input
          type="text"
          placeholder="Search by title, field or skill..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterField}
          onChange={(e) => setFilterField(e.target.value)}
        >
          <option value="all">All Fields</option>
          <option value="it">IT / Software</option>
          <option value="data">Data & AI</option>
          <option value="business">Business / Finance</option>
          <option value="design">Design / UI-UX</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="created">Sort: Newest</option>
          <option value="title">Sort: Title (A-Z)</option>
          <option value="salary">Sort: Salary</option>
        </select>

        <span className="career-count-pill">
          {filteredCareers.length} careers
        </span>
      </div>

      {/* Add new career form */}
      <div className="career-box">
        <input
          placeholder="Career Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Field (e.g., IT, Medical)"
          value={field}
          onChange={(e) => setField(e.target.value)}
        />
        <input
          placeholder="Salary Range (e.g., 6–12 LPA)"
          value={salaryRange}
          onChange={(e) => setSalaryRange(e.target.value)}
        />
        <input
          placeholder="Skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />
        <input
          placeholder="Education Requirement"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
        />
        <textarea
          placeholder="Career Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          className="btn-main"
          onClick={handleAddCareer}
          disabled={submitting}
        >
          {submitting ? "Adding..." : "Add Career"}
        </button>
      </div>

      {/* Careers table */}
      <h2 className="section-title" style={{ marginTop: "25px" }}>
        All Careers
      </h2>

      {loadingCareers ? (
        <div className="empty-state">Loading careers...</div>
      ) : filteredCareers.length === 0 ? (
        <div className="empty-state">
          No careers added yet. Use the form above to create one.
        </div>
      ) : (
        <table className="career-table">
          <thead>
            <tr>
              <th>Career</th>
              <th>Field</th>
              <th>Salary</th>
              <th>Skills</th>
              <th>Education</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCareers.map((career) => (
              <tr key={career._id}>
                <td>{career.title}</td>
                <td>{career.field}</td>
                <td>{career.salaryRange || "-"}</td>
                <td>{(career.skills || []).join(", ")}</td>
                <td>{career.education || "-"}</td>
                <td>
                  <button onClick={() => setEditingCareer(career)}>Edit</button>
                  <button onClick={() => handleDeleteCareer(career._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Edit modal */}
      <EditCareerModal
        isOpen={!!editingCareer}
        career={editingCareer}
        onClose={() => setEditingCareer(null)}
        onSave={handleUpdateCareer}
        submitting={submitting}
      />
    </>
  );

  const renderCounsellorRequests = () => (
    <>
      <div className="dashboard-header">
        <div>
          <h1>Counsellor Requests</h1>
          <p>Approve or reject counsellor onboarding requests.</p>
        </div>
      </div>

      <div className="table-box">
        <h3>Requests</h3>
        <table className="simple-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Expertise</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {counsellorRequests.map((req) => (
              <tr key={req.id}>
                <td>{req.name}</td>
                <td>{req.expertise}</td>
                <td>{req.experience}</td>
                <td>
                  <span className={`status-pill ${req.status.toLowerCase()}`}>
                    {req.status}
                  </span>
                </td>
                <td>
                  <button className="tiny-btn">Approve</button>
                  <button className="tiny-btn danger">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderUserActivity = () => (
    <>
      <div className="dashboard-header">
        <div>
          <h1>User Activity</h1>
          <p>Track how students and counsellors are using the platform.</p>
        </div>
      </div>

      <div className="table-box">
        <h3>Recent Actions</h3>
        <table className="simple-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Action</th>
              <th>Date &amp; Time</th>
            </tr>
          </thead>
          <tbody>
            {userActivity.map((log) => (
              <tr key={log.id}>
                <td>{log.user}</td>
                <td>{log.role}</td>
                <td>{log.action}</td>
                <td>{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <div className="dashboard-header">
        <div>
          <h1>Settings</h1>
          <p>Configure admin preferences and AI behaviour.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="setting-card">
          <h3>Theme</h3>
          <p>Toggle between light and dark mode for the admin panel.</p>
          <button className="btn-main" style={{ width: "180px" }}>
            Toggle Dark Mode (Demo)
          </button>
        </div>

        <div className="setting-card">
          <h3>AI Recommendation Rules</h3>
          <p>Control how the AI assistant recommends careers to students.</p>
          <ul>
            <li>Academic performance: <strong>Medium</strong></li>
            <li>Interests &amp; hobbies: <strong>High</strong></li>
            <li>Market demand: <strong>High</strong></li>
          </ul>
          <button className="btn-main" style={{ width: "220px", marginTop: 10 }}>
            Edit AI Rules (Demo)
          </button>
        </div>

        <div className="setting-card">
          <h3>Profile</h3>
          <p>Update your admin details or reset your password.</p>
          <button className="btn-main" style={{ width: "200px" }}>
            Update Profile (Demo)
          </button>
        </div>
      </div>
    </>
  );

  // Decide which section to show
  let content = null;
  if (activeSection === "dashboard") content = renderDashboard();
  else if (activeSection === "careers") content = renderManageCareers();
  else if (activeSection === "requests") content = renderCounsellorRequests();
  else if (activeSection === "activity") content = renderUserActivity();
  else content = renderSettings();

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>

        <div
          className={
            activeSection === "dashboard"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActiveSection("dashboard")}
        >
          Dashboard
        </div>

        <div
          className={
            activeSection === "careers" ? "sidebar-item active" : "sidebar-item"
          }
          onClick={() => setActiveSection("careers")}
        >
          Manage Careers
        </div>

        <div
          className={
            activeSection === "requests"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActiveSection("requests")}
        >
          Counsellor Requests
        </div>

        <div
          className={
            activeSection === "activity"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActiveSection("activity")}
        >
          User Activity
        </div>

        <div
          className={
            activeSection === "settings"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActiveSection("settings")}
        >
          Settings
        </div>
      </div>

      {/* Main content */}
      <div className="dashboard-content">{content}</div>
    </div>
  );
}
