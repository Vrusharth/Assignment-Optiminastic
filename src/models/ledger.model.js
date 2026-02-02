import db from "../config/db.js";

export const insertLedgerEntry = async ({ client_id, type, amount, note }) => {
  return await db.run(
    `INSERT INTO ledger (client_id, type, amount, note, created_at)
     VALUES (?, ?, ?, ?, datetime('now'))`,
    client_id,
    type,
    amount,
    note
  );
};
