import { getWalletByClientId, updateWalletBalance } from "../models/wallet.model.js";
import { insertLedgerEntry } from "../models/ledger.model.js";
import db from "../config/db.js";

export const creditWallet = async ({ client_id, amount }) => {
  try {
    await db.exec("BEGIN TRANSACTION");

    const wallet = await getWalletByClientId(client_id);
    if (!wallet) throw new Error("Wallet not found");

    await updateWalletBalance(client_id, amount);
    await insertLedgerEntry({
      client_id,
      type: "CREDIT",
      amount,
      note: "Admin credited wallet",
    });

    await db.exec("COMMIT");

    return { message: `Wallet credited with ${amount}`, balance: wallet.balance + amount };
  } catch (err) {
    await db.exec("ROLLBACK");
    throw err;
  }
};

export const debitWallet = async ({ client_id, amount }) => {
  try {
    await db.exec("BEGIN TRANSACTION");

    const wallet = await getWalletByClientId(client_id);
    if (!wallet) throw new Error("Wallet not found");
    if (wallet.balance < amount) throw new Error("Insufficient balance");

    await updateWalletBalance(client_id, -amount);
    await insertLedgerEntry({
      client_id,
      type: "DEBIT",
      amount,
      note: "Admin debited wallet",
    });

    await db.exec("COMMIT");

    return { message: `Wallet debited by ${amount}`, balance: wallet.balance - amount };
  } catch (err) {
    await db.exec("ROLLBACK");
    throw err;
  }
};
