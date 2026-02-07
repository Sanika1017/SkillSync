const express = require("express");
const router = express.Router();

router.use("/auth", require("./routes/authRoutes"));
router.use("/projects", require("./routes/projectRoutes"));
router.use("/match", require("./routes/matchRoutes"));

module.exports = router;
