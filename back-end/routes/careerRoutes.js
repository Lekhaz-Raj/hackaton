import express from "express";
import Career from "../models/Career.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";


const router = express.Router();

/**
 * @route POST /api/careers
 * @desc Add a new career (Admin only)
 */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, field, description, salaryRange, skills, education } = req.body;

    const newCareer = new Career({
      title,
      field,
      description,
      salaryRange,
      skills,
      education,
    });

    await newCareer.save();

    res.json({
      success: true,
      msg: "Career added successfully",
      career: newCareer,
    });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server Error" });
  }
});

/**
 * @route GET /api/careers
 * @desc Get all careers (Public)
 */
router.get("/", async (req, res) => {
  try {
    const careers = await Career.find().sort({ createdAt: -1 });
    res.json({ success: true, careers });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server Error" });
  }
});

/**
 * @route PUT /api/careers/:id
 * @desc Update career (Admin only)
 */
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!updated) {
      return res.status(404).json({ success: false, msg: "Career not found" });
    }

    res.json({ success: true, msg: "Career updated successfully", career: updated });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server Error" });
  }
});

/**
 * @route DELETE /api/careers/:id
 * @desc Delete career (Admin only)
 */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deleted = await Career.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, msg: "Career not found" });
    }

    res.json({ success: true, msg: "Career deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server Error" });
  }
});

export default router;
