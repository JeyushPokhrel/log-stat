
const express = require("express");
const router = express.Router();
const { createStat, fetchStats } = require("../controllers/statController");

router.post("/stats", createStat); // AI sends stats
router.get("/stats", fetchStats);  // frontend fetches stats

module.exports = router;
