import express from "express";
import { createUser, getUsers,deleteUsers } from "../controllers/userController.js";

const router = express.Router();

// GET all users
router.get("/", getUsers);

// CREATE user
router.post("/", createUser);

// DELETE user by ID
router.delete("/:id", deleteUsers);

export default router;
