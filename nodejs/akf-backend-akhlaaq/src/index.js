const express = require("express");

const app = express();

app.listen(8080, () => {
  console.log(`server running on port: 8080`);
});

app.use(`/`, (req, res) => {
  res.status(200).json({ success: true });
});
