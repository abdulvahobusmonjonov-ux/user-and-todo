import * as todoService from "../services/todo.service.js";

// Controller functions handle incoming requests, delegate to the service
// layer and send an appropriate response back to the client.

// GET /api/todo
export const getTodos = async (req, res, next) => {
  try {
    const todos = await todoService.getAllTodos();
    res.json(todos);
  } catch (error) {
    next(error);
  }
};

// GET /api/todo/:id
export const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const todo = await todoService.getTodo(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    next(error);
  }
};

// POST /api/todo
export const createTodo = async (req, res, next) => {
  try {
    const newTodo = await todoService.createTodo(req.body);
    res.status(201).json(newTodo);
  } catch (error) {
    next(error);
  }
};