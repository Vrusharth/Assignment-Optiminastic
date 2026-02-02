import express from "express";
import { creditWalletController, debitWalletController } from "../controller/admin.controller.js";

const router = express.Router();

router.post("/wallet/credit", creditWalletController);
router.post("/wallet/debit", debitWalletController);

export default router;  
