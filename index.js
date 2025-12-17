const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to Library Management System" });
});

//app.all("*", (req, res) => { 
//    res.status(500).send("The requested resource was not found.");
//});

app.listen(PORT, () => {
  console.log(`Server is running on port https://localhost:${PORT}`);
});