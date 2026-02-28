import * as todoRepository from "../repositories/todo.repository.js";

export const getAllTodos = async () => {
  return await todoRepository.findAll();
};

export const getTodo = async (id) => {
  const todo = await todoRepository.findById(id);

  if (!todo) {
    const error = new Error("Todo not found");
    error.statusCode = 404;
    throw error;
  }

  return todo;
};

export const createTodo = async (data) => {
  if (!data.title || !data.description || !data.userId) {
    const error = new Error("Title, description and userId required");
    error.statusCode = 400;
    throw error;
  }

  return await todoRepository.create(data);
};