// src/components/EditCareerModal.jsx
import { useEffect, useState } from "react";

export default function EditCareerModal({
  isOpen,
  career,
  onClose,
  onSave,
  submitting,
}) {
  const [title, setTitle] = useState("");
  const [field, setField] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");

  // Load selected career into form
  useEffect(() => {
    if (career) {
      setTitle(career.title || "");
      setField(career.field || "");
      setSalaryRange(career.salaryRange || "");
      setSkills((career.skills || []).join(", "));
      setEducation(career.education || "");
      setDescription(career.description || "");
    }
  }, [career]);

  if (!isOpen || !career) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title,
      field,
      salaryRange,
      skills,
      education,
      description,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Edit Career</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <input
            placeholder="Career Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Field"
            value={field}
            onChange={(e) => setField(e.target.value)}
          />
          <input
            placeholder="Salary Range"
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
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="modal-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-main"
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
