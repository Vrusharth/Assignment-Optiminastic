import { creditWallet, debitWallet } from "../services/wallet.js";

export const creditWalletController = async (req, res) => {
  const { client_id, amount } = req.body;
  try {
    const result = await creditWallet({ client_id, amount });
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const debitWalletController = async (req, res) => {
  const { client_id, amount } = req.body;
  try {
    const result = await debitWallet({ client_id, amount });
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
