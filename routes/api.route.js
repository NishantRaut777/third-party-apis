import express from "express";
import { getBitCoinPrice, getDogImage, getPosts } from "../controllers/api.controller.js";

const router = express.Router()

router.get("/posts", getPosts);
router.get("/bitcoin", getBitCoinPrice);
router.get("/dog", getDogImage);

export const apiRoutes = router;