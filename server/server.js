const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ override: true });

const chatRoutes = require("./routes/chatRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use("/api/chat", chatRoutes);

const apiKey = process.env.GROQ_API_KEY;
if (apiKey) {
  console.log(`GROQ API Key loaded: ${apiKey.substring(0, 7)}...${apiKey.substring(apiKey.length - 4)}`);
} else {
  console.error("ERROR: GROQ_API_KEY not found in .env file!");
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
