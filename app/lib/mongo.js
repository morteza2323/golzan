// lib/mongo.js
import { MongoClient } from "mongodb";

const url = process.env.MONGODB_URI; // مثال: mongodb://...
const dbName = process.env.MONGODB_DB || "mydb";

let client;
let cached;

export async function getDb() {
  if (cached) return cached;
  client = new MongoClient(url, { useNewUrlParser: true, useUnifiedTopology: true });
  await client.connect();
  cached = client.db(dbName);
  return cached;
}
