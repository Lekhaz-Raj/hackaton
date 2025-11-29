import { useState } from "react";
import { motion } from "framer-motion";
import "./Careers.css";

export default function Careers() {
  const allCareers = [
    // ===== IT & SOFTWARE =====
    { title: "Software Engineer", desc: "Design and build software applications.", category: "IT & Software" },
    { title: "Full Stack Developer", desc: "Work on both frontend and backend systems.", category: "IT & Software" },
    { title: "Frontend Developer", desc: "Build user-facing web interfaces.", category: "IT & Software" },
    { title: "Backend Developer", desc: "Develop server-side logic and APIs.", category: "IT & Software" },
    { title: "Mobile App Developer", desc: "Create Android and iOS applications.", category: "IT & Software" },
    { title: "DevOps Engineer", desc: "Automate deployment and infrastructure.", category: "IT & Software" },
    { title: "Cloud Engineer", desc: "Design cloud-based systems and services.", category: "IT & Software" },
    { title: "Cybersecurity Analyst", desc: "Protect systems from security threats.", category: "IT & Software" },
    { title: "Network Administrator", desc: "Manage and maintain computer networks.", category: "IT & Software" },
    { title: "Database Administrator", desc: "Manage and optimize databases.", category: "IT & Software" },
    { title: "Game Developer", desc: "Create video games for various platforms.", category: "IT & Software" },
    { title: "Blockchain Developer", desc: "Build decentralized blockchain applications.", category: "IT & Software" },
    { title: "Site Reliability Engineer", desc: "Ensure reliability of large-scale systems.", category: "IT & Software" },
    { title: "Systems Analyst", desc: "Analyze and improve IT systems.", category: "IT & Software" },

    // ===== DATA & AI =====
    { title: "Data Scientist", desc: "Extract insights from data using ML and statistics.", category: "Data & AI" },
    { title: "Data Analyst", desc: "Analyze data and create reports.", category: "Data & AI" },
    { title: "Business Intelligence Analyst", desc: "Build dashboards and data visualizations.", category: "Data & AI" },
    { title: "Machine Learning Engineer", desc: "Build and deploy ML models.", category: "Data & AI" },
    { title: "AI Engineer", desc: "Develop AI-based solutions and products.", category: "Data & AI" },
    { title: "Data Engineer", desc: "Build data pipelines and ETL workflows.", category: "Data & AI" },
    { title: "Computer Vision Engineer", desc: "Work with image and video AI systems.", category: "Data & AI" },
    { title: "NLP Engineer", desc: "Build language and text-based AI systems.", category: "Data & AI" },

    // ===== BUSINESS & MANAGEMENT =====
    { title: "Product Manager", desc: "Define product vision and roadmap.", category: "Business & Management" },
    { title: "Project Manager", desc: "Plan and manage project delivery.", category: "Business & Management" },
    { title: "Business Analyst", desc: "Bridge business requirements and tech.", category: "Business & Management" },
    { title: "Operations Manager", desc: "Optimize day-to-day operations.", category: "Business & Management" },
    { title: "HR Manager", desc: "Recruit and manage human resources.", category: "Business & Management" },
    { title: "Entrepreneur / Startup Founder", desc: "Build and lead your own venture.", category: "Business & Management" },
    { title: "Management Consultant", desc: "Advise companies on strategy and growth.", category: "Business & Management" },
    { title: "Marketing Manager", desc: "Lead marketing strategies and campaigns.", category: "Business & Management" },
    { title: "Sales Manager", desc: "Drive revenue and manage sales teams.", category: "Business & Management" },
    { title: "Customer Success Manager", desc: "Ensure customer satisfaction and retention.", category: "Business & Management" },

    // ===== FINANCE =====
    { title: "Chartered Accountant", desc: "Handle accounting, audit and taxation.", category: "Finance" },
    { title: "Financial Analyst", desc: "Analyze investments and financial performance.", category: "Finance" },
    { title: "Investment Banker", desc: "Work on large financial deals and IPOs.", category: "Finance" },
    { title: "Risk Analyst", desc: "Assess financial and operational risks.", category: "Finance" },
    { title: "Actuary", desc: "Analyze risk using mathematics and statistics.", category: "Finance" },
    { title: "Wealth Manager", desc: "Manage portfolios of high-net-worth clients.", category: "Finance" },
    { title: "Stock Market Analyst", desc: "Research and analyze market trends.", category: "Finance" },
    { title: "Tax Consultant", desc: "Advise individuals and firms on taxation.", category: "Finance" },

    // ===== ENGINEERING CORE =====
    { title: "Mechanical Engineer", desc: "Design mechanical systems and machines.", category: "Engineering Core" },
    { title: "Civil Engineer", desc: "Design and construct infrastructure.", category: "Engineering Core" },
    { title: "Electrical Engineer", desc: "Work with power systems and circuits.", category: "Engineering Core" },
    { title: "Electronics Engineer", desc: "Design electronic circuits and devices.", category: "Engineering Core" },
    { title: "Chemical Engineer", desc: "Develop chemical processes and plants.", category: "Engineering Core" },
    { title: "Automobile Engineer", desc: "Design and test vehicles.", category: "Engineering Core" },
    { title: "Aerospace Engineer", desc: "Work on aircraft and spacecraft.", category: "Engineering Core" },
    { title: "Robotics Engineer", desc: "Build and program robots.", category: "Engineering Core" },
    { title: "Industrial Engineer", desc: "Improve manufacturing and workflows.", category: "Engineering Core" },
    { title: "Environmental Engineer", desc: "Work on sustainable engineering solutions.", category: "Engineering Core" },

    // ===== MEDICAL & HEALTHCARE =====
    { title: "Doctor (MBBS)", desc: "Diagnose and treat patients.", category: "Medical & Healthcare" },
    { title: "Dentist", desc: "Care for teeth and oral health.", category: "Medical & Healthcare" },
    { title: "Nurse", desc: "Provide patient care in hospitals.", category: "Medical & Healthcare" },
    { title: "Pharmacist", desc: "Dispense medicines and advise patients.", category: "Medical & Healthcare" },
    { title: "Physiotherapist", desc: "Help patients recover physical movement.", category: "Medical & Healthcare" },
    { title: "Psychologist", desc: "Support mental health and therapy.", category: "Medical & Healthcare" },
    { title: "Dietician / Nutritionist", desc: "Guide on food and nutrition.", category: "Medical & Healthcare" },
    { title: "Biomedical Engineer", desc: "Develop medical equipment and devices.", category: "Medical & Healthcare" },
    { title: "Lab Technician", desc: "Conduct medical tests and analysis.", category: "Medical & Healthcare" },
    { title: "Public Health Specialist", desc: "Work on healthcare policies and programs.", category: "Medical & Healthcare" },

    // ===== ARTS, MEDIA & DESIGN =====
    { title: "Graphic Designer", desc: "Create visuals for brands and media.", category: "Arts & Design" },
    { title: "UI/UX Designer", desc: "Design user interfaces and experiences.", category: "Arts & Design" },
    { title: "Animator", desc: "Create 2D/3D animations.", category: "Arts & Design" },
    { title: "Video Editor", desc: "Edit videos for films and content.", category: "Arts & Design" },
    { title: "Photographer", desc: "Capture and edit photographs.", category: "Arts & Design" },
    { title: "Interior Designer", desc: "Design interior spaces.", category: "Arts & Design" },
    { title: "Fashion Designer", desc: "Create clothing and accessories.", category: "Arts & Design" },
    { title: "Content Writer", desc: "Write blogs, articles and scripts.", category: "Arts & Design" },
    { title: "Social Media Manager", desc: "Manage online brand presence.", category: "Arts & Design" },
    { title: "Digital Marketer", desc: "Plan and run digital marketing campaigns.", category: "Arts & Design" },

    // ===== EDUCATION & RESEARCH =====
    { title: "School Teacher", desc: "Teach school-level subjects.", category: "Education & Research" },
    { title: "College Lecturer", desc: "Teach at college/university level.", category: "Education & Research" },
    { title: "Research Scientist", desc: "Conduct scientific research.", category: "Education & Research" },
    { title: "Data Science Researcher", desc: "Work on advanced AI/ML research.", category: "Education & Research" },
    { title: "Education Consultant", desc: "Guide institutions on curriculum and policy.", category: "Education & Research" },
    { title: "Career Counsellor", desc: "Guide students in choosing careers.", category: "Education & Research" },

    // ===== GOVERNMENT & PUBLIC SECTOR =====
    { title: "IAS / Civil Services Officer", desc: "Administrative services in government.", category: "Government & Public" },
    { title: "IPS Officer", desc: "Police and law enforcement leadership.", category: "Government & Public" },
    { title: "Defence Officer (Army/Navy/Airforce)", desc: "Serve in the armed forces.", category: "Government & Public" },
    { title: "Public Policy Analyst", desc: "Work on government policies.", category: "Government & Public" },
    { title: "Government Engineer", desc: "Engineering roles in PSUs and govt.", category: "Government & Public" },
    { title: "Bank PO / Government Banker", desc: "Work in nationalized banks.", category: "Government & Public" },

    // ===== LAW & SOCIAL =====
    { title: "Lawyer / Advocate", desc: "Practice law and represent clients.", category: "Law & Social" },
    { title: "Corporate Lawyer", desc: "Handle legal matters for companies.", category: "Law & Social" },
    { title: "Judge (after exams)", desc: "Preside over court proceedings.", category: "Law & Social" },
    { title: "Social Worker", desc: "Work in NGOs and social development.", category: "Law & Social" },
    { title: "Human Rights Officer", desc: "Protect and promote human rights.", category: "Law & Social" },

    // ===== HOSPITALITY, TRAVEL & MISC =====
    { title: "Hotel Manager", desc: "Manage hotel operations.", category: "Hospitality & Travel" },
    { title: "Chef", desc: "Create dishes in restaurants and hotels.", category: "Hospitality & Travel" },
    { title: "Travel Consultant", desc: "Plan trips and tours for clients.", category: "Hospitality & Travel" },
    { title: "Aviation Cabin Crew", desc: "Ensure passenger comfort and safety.", category: "Hospitality & Travel" },
    { title: "Event Manager", desc: "Plan and execute events & conferences.", category: "Hospitality & Travel" },
  ];

  const categories = [
    "All",
    "IT & Software",
    "Data & AI",
    "Business & Management",
    "Finance",
    "Engineering Core",
    "Medical & Healthcare",
    "Arts & Design",
    "Education & Research",
    "Government & Public",
    "Law & Social",
    "Hospitality & Travel",
  ];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = allCareers.filter((c) => {
    const matchesCategory =
      selectedCategory === "All" || c.category === selectedCategory;
    const matchesSearch = c.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="careers-page">
      <h1 className="careers-title">Career Paths</h1>
      <p className="careers-sub">
        Browse various career options across multiple domains.
      </p>

      {/* Category Filters */}
      <div className="career-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={
              cat === selectedCategory
                ? "filter-pill filter-pill-active"
                : "filter-pill"
            }
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search careers..."
        className="career-search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Cards */}
      <div className="career-grid">
        {filtered.map((c, i) => (
          <motion.div
            className="career-card"
            key={c.title + i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
          >
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <span className="career-tag">{c.category}</span>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <p style={{ marginTop: "20px" }}>
            No careers found. Try another keyword or category.
          </p>
        )}
      </div>
    </div>
  );
}
