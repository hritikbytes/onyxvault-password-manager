const express = require("express");
const app = express();
const port = 3000;
const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");


dotenv.config();

const url = process.env.MONGO_URI;
const client = new MongoClient(url);
app.use(bodyParser.json());
app.use(cors());

const dbName = "onyxvault";

client.connect();
const db = client.db(dbName);

app.get("/", async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection("documents");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

app.post("/", async (req, res) => {
  const data = req.body;
  const db = client.db(dbName);
  const collection = db.collection("documents");
  const insertResult = await collection.insertOne(data);
  res.send({ success: true, id: insertResult.insertedId });
});

app.delete("/", async (req, res) => {
  const data = req.body;
  const db = client.db(dbName);
  const collection = db.collection("documents");
  const insertResult = await collection.deleteOne(data);
  res.send({ success: true, deletedCount: insertResult.deletedCount });
});

app.put("/", async (req, res) => {
  const data = req.body;
  const db = client.db(dbName);
  const collection = db.collection("documents");
  const updateResult = await collection.updateOne(
    { id: data.id },
    { $set: data }
  );
  res.send({ success: true, matchedCount: updateResult.matchedCount });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
