
const express = require("express");
const router = express.Router();
const { createLog, fetchLogs } = require("../controllers/logController");

router.post("/logs", createLog); // AI sends logs
router.get("/logs", fetchLogs);  // frontend fetches logs

module.exports = router;