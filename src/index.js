require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const entriesRouter = require("./routes/entries");

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, message: "Favorite Media API" }));
app.use("/api/entries", entriesRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
