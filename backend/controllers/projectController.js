const db = require("../config/db");

exports.createProject = (req, res) => {
  const { title, description } = req.body;
  db.query("INSERT INTO projects(title, description) VALUES(?,?)", [title, description]);
  res.json({ message: "Project Created" });
};
