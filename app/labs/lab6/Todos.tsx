"use client";

import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const button = "rounded px-3 py-1.5 text-sm text-white";

export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");

  const findAll = async () => setTodos(await client.findAllTodos());
  const findCompleted = async () => setTodos(await client.findCompletedTodos());
  const create = async () => {
    const todo = await client.createTodo({ title, completed: false });
    setTodos([...todos, todo]);
  };
  const toggle = async (todo: client.Todo) => {
    const updated = { ...todo, completed: !todo.completed };
    await client.updateTodo(updated);
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };
  const remove = async (todoId: string) => {
    await client.deleteTodo(todoId);
    setTodos(todos.filter((t) => t._id !== todoId));
  };

  useEffect(() => {
    findAll();
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button type="button" id="wd-lab6-find-all" onClick={findAll} className={`${button} bg-blue-600`}>
          Find all
        </button>
        <button type="button" id="wd-lab6-find-completed" onClick={findCompleted} className={`${button} bg-green-600`}>
          Find completed
        </button>
        <button type="button" id="wd-lab6-create" onClick={create} className={`${button} bg-red-600`}>
          Create
        </button>
        <input
          id="wd-lab6-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <a id="wd-lab6-todos-link" href={`${HTTP_SERVER}/lab6/todos`} className="text-blue-700 underline">
          /lab6/todos
        </a>
      </div>
      <ul className="m-0 max-w-xl list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center gap-2 rounded border border-neutral-300 px-3 py-1.5"
          >
            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
            <span className={`flex-1 ${todo.completed ? "line-through" : ""}`}>{todo.title}</span>
            <FaTrash onClick={() => remove(todo._id)} className="cursor-pointer text-red-600" />
          </li>
        ))}
      </ul>
      <hr className="my-3" />
    </div>
  );
}
