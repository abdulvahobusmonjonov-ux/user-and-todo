import {v4 as uuidv4 } from "uuid"

let todos = []

export const findAll = async () => {
  return todos
}

export const findById = async (id) => {
return todos.find(todo => todo.id === id)
}

export const create = async (data) => {
const newtodo = {
    id:uuidv4(),
    ...data
  }

todos.push(newtodo)
return newtodo
}