import express from "express";
import Issue from "../models/Issue.js";

const router = express.Router();


// ✅ CREATE ISSUE
router.post("/", async (req, res) => {
  try {
    const issue = await Issue.create(req.body);
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET ALL ISSUES (Dashboard)
router.get("/", async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET USER ISSUES (IMPORTANT FOR YOU)
router.get("/user/:name", async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.params.name });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ UPDATE STATUS
router.put("/:id", async (req, res) => {
  try {
    const updated = await Issue.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ DELETE ISSUE
router.delete("/:id", async (req, res) => {
  try {
    await Issue.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;