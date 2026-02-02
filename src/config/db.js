import sqlite3 from "sqlite3";
import { open } from "sqlite";
import fs from 'fs'

const db = await open({
  filename: "./src/db/database.db",
  driver: sqlite3.Database
});

// Read schema file
const schema = fs.readFileSync("./src/db/schema.sql", "utf8");

// Execute schema
await db.exec(schema);

console.log("SQLite database connected and schema initiated");

export default db;
