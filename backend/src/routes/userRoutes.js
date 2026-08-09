import express from "express";

const router = express.Router();

// get all users
router.get("/user", requireAuth, requireAdmin, getAllUsers);

// get single user
router.get("/user/:id", requireAuth, getUserById);

// create user
router.post("/user", createUser);

// delete user
router.delete("/user/:id", deleteUser);


export default router;