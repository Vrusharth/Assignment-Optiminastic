import db from "../config/db.js";

export const getWalletByClientId = async (clientId) => {
  return await db.get('SELECT * FROM wallets WHERE client_id = ?', clientId);
};

export const updateWalletBalance = async (clientId, amount) => {
  return await db.run(
    'UPDATE wallets SET balance = balance + ? WHERE client_id = ?',
    amount,
    clientId
  );
};

