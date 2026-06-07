const express = require("express");
const exampleRouter = require("./routes/example")

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Express API template" });
});

app.use("/example" , exampleRouter);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
