const express = require("express");
const app = express();
const port = 3000;
const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const url = process.env.MONGO_URI;
if (!url) {
  console.error("Missing MONGO_URI. Add it to backend/.env");
  process.exit(1);
}

const client = new MongoClient(url);
app.use(bodyParser.json());
app.use(cors());

const dbName = "onyxvault";

app.get("/", async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection("documents");
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch records" });
  }
});

app.post("/", async (req, res) => {
  try {
    const data = req.body;
    const db = client.db(dbName);
    const collection = db.collection("documents");
    const insertResult = await collection.insertOne(data);
    res.send({ success: true, id: insertResult.insertedId });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to save record" });
  }
});

app.delete("/", async (req, res) => {
  try {
    const data = req.body;
    const db = client.db(dbName);
    const collection = db.collection("documents");
    const insertResult = await collection.deleteOne(data);
    res.send({ success: true, deletedCount: insertResult.deletedCount });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to delete record" });
  }
});

app.put("/", async (req, res) => {
  try {
    const data = req.body;
    const db = client.db(dbName);
    const collection = db.collection("documents");
    
    // Remove _id from data to prevent MongoDB from attempting to modify the immutable field
    delete data._id;

    const updateResult = await collection.updateOne(
      { id: data.id },
      { $set: data }
    );
    res.send({ success: true, matchedCount: updateResult.matchedCount });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to update record" });
  }
});

async function startServer() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    app.listen(port, () => {
      console.log(`API server listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
