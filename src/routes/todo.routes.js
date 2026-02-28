import { Router } from "express";
import {
  getTodos,
  getTodoById,
  createTodo,
} from "../controllers/todo.controller.js";

// /api/todo routes
const router = Router();

// get all todos
router.get("/", getTodos);

// get one todo by id
router.get("/:id", getTodoById);

// create a new todo
router.post("/", createTodo);

export default router;