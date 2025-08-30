import { Router } from "express";
import { getPostById, getPosts } from "./controller.js";

const router = Router();

router.get("/get-posts", getPosts);
router.get("/get-posts/:id", getPostById);

export default router;