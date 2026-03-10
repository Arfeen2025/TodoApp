import { Todo } from "./Todo";

export class User {
  id: number;
  name: string;
  // age: number;
  // gender: string;
  email: string;
  password: string;
  todos: Todo[];

  todoIdCounter: number = 1;

  constructor(
    id: number,
    name: string,
    // age: number,
    // gender: string,
    email: string,
    password: string,
  ) {
    this.id = id;
    this.name = name;
    // this.age = age;
    // this.gender = gender;
    this.email = email;
    this.password = password;
    this.todos = [];
  }

  // // User class
  // addTodo(task: string, dueDate: string | null = null) {
  //   // const id = this.todos.length + 1;
  //   const id = this.todoIdCounter++;
  //   this.todos.push(new Todo(task, id, dueDate));
  // }

  // removeTodo(id: number) {
  //   const index = this.todos.findIndex((todo) => todo.id === id);
  //   if (index !== -1) {
  //     this.todos.splice(index, 1);
  //   }
  // }

  // editTodo(id: number, task: string) {
  //   const todo = this.todos.find((todo) => todo.id === id);
  //   if (todo) {
  //     todo.task = task;
  //   }
  // }
}
