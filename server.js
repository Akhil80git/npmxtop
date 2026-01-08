const express = require("express");
const QRCode = require("qrcode");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

// in-memory DB
const qrDB = {};

app.use(express.json());
app.use(express.static("public"));

// Generate QR
app.post("/api/generate", async (req, res) => {
  const { id, name, other } = req.body;

  if (!id || !name || !other) {
    return res.status(400).json({ error: "All fields required" });
  }

  const uniqueId = "38373-" + Math.floor(10000 + Math.random() * 90000);

  const data = {
    uniqueId,
    id,
    name,
    other,
    time: new Date().toLocaleString()
  };

  qrDB[uniqueId] = data;

  const qr = await QRCode.toDataURL(JSON.stringify(data));

  res.json({ qr, data });
});

// Scan QR
app.post("/api/scan", (req, res) => {
  const { uniqueId } = req.body;

  if (!qrDB[uniqueId]) {
    return res.status(404).json({ error: "Data not found" });
  }

  res.json(qrDB[uniqueId]);
});

app.listen(PORT, () => {
  console.log(`✅ Server running: http://localhost:${PORT}`);
});
