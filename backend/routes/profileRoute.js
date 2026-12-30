import express from "express";
import { getProfile, updateProfile } from "../controllers/profileController.js";
import { verifyToken } from "../midleware/verifyToken.js";

const route = express.Router();

route.get("/", verifyToken, getProfile);
route.put("/update", verifyToken, updateProfile);

export default route;
