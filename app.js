const express = require("express");
const path = require("path");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Dummy employee credentials
const employee = {
  username: "employee1",
  password: "12345"
};

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === employee.username && password === employee.password) {
    res.redirect("/dashboard.html");
  } else {
    res.send("Invalid login credentials");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
