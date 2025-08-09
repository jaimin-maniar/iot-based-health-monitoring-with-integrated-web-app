const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const HealthData = require("./models/HealthData"); // Assuming this is your schema file
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const TELEGRAM_BOT_TOKEN = "YOUR_BOT_TOKEN";
const CHAT_ID = "YOUR_CHAT_ID";

// Function to send Telegram alerts
async function sendTelegramAlert(message, latitude, longitude) {
  try {
    // Send text message
    await axios.post(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: message,
      }
    );

    // Send location if available
    if (latitude && longitude) {
      await axios.post(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendLocation`,
        {
          chat_id: CHAT_ID,
          latitude,
          longitude,
        }
      );
    }
  } catch (error) {
    console.error("Error sending Telegram message:", error.message);
  }
}

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/iot_health", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Welcome to the Health Data API!");
});

// Define route to handle POST request for health data
app.post("/api/healthdata", async (req, res) => {
  try {
    // Destructure the data from the request body, setting default values if necessary
    const {
      ecgValue, // Set default value to 0 if ecgValue is missing
      bpm,
      fallDetected,
      ambientTemp,
      objectTemp,
      latitude,
      longitude,
    } = req.body;

    // If essential fields like bpm or fallDetected are missing, return a bad request error
    if (
      bpm === undefined ||
      fallDetected === undefined ||
      ambientTemp === undefined ||
      objectTemp === undefined
    ) {
      return res
        .status(400)
        .json({ error: "Missing essential health data fields" });
    }

    const data = new HealthData({
      ecgValue,
      bpm,
      fallDetected,
      ambientTemp,
      objectTemp,
    });

    // Create a new HealthData object

    // Save the data to MongoDB
    if (data) {
      await data.save();
    }

    const alerts = [];
    // Check for conditions that need alerting
    if (fallDetected) alerts.push("⚠️ Fall detected!");
    if (bpm > 105) alerts.push(`❤️ High BPM detected: ${bpm}`);
    if (objectTemp > 38) alerts.push(`🔥 High Body Temp: ${objectTemp}°C`);
    if (ambientTemp > 45) alerts.push(`🌡️ High Room Temp: ${ambientTemp}°C`);

    // If any alerts are present, send a Telegram message
    if (alerts.length > 0) {
      const message = `🚨 Health Alert!\n\n${alerts.join("\n")}`;
      await sendTelegramAlert(message, latitude, longitude);
    }

    // Respond with a success message
    res.status(200).json({ message: "Data saved successfully" });
  } catch (err) {
    // Log any errors
    console.error("Error saving health data:", err);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Define route to get the latest health data
app.get("/api/healthdata/latest", async (req, res) => {
  try {
    const latest = await HealthData.findOne().sort({ createdAt: -1 });
    res.status(200).json(latest);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

// Set the port for the backend to run
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
