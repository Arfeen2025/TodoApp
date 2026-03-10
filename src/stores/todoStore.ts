import { defineStore } from "pinia";
import { computed } from "vue";
import { useAuthStore } from "./authStore";
import { Todo } from "../classes/Todo";

export const useTodoStore = defineStore("todo", () => {
  const auth = useAuthStore();
  const currentYear = new Date().getFullYear();
  const minDate = `${currentYear}-01-01`;
  const maxDate = `${currentYear}-12-31`;

  const todos = computed(() => auth.currentUser?.todos ?? []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function addTodo(task: string, dueDate: string | null) {
    if (!auth.currentUser) return;

    const id = auth.currentUser.todoIdCounter++;
    const due = dueDate?.trim() ? dueDate : null;
    auth.currentUser.todos.push(new Todo(task, id, due!));
  }

  function removeTodo(id: number) {
    if (!auth.currentUser) return;

    auth.currentUser.todos = auth.currentUser.todos.filter((t) => t.id !== id);
  }

  function editTodo(id: number, newTask: string) {
    if (!auth.currentUser) return;

    const todo = auth.currentUser.todos.find((t) => t.id === id);
    if (todo) todo.task = newTask;
  }

  function updateDueDate(id: number, dueDate: string | null) {
    if (!auth.currentUser) return;

    const todo = auth.currentUser.todos.find((t) => t.id === id);
    if (todo) todo.dueDate = dueDate!;
  }
  function isValidDate(dateString: string | null | undefined): boolean {
    // Empty due date is valid
    if (!dateString) return true;

    const selected = new Date(dateString);
    selected.setHours(0, 0, 0, 0);

    const min = new Date(minDate);
    const max = new Date(maxDate);

    min.setHours(0, 0, 0, 0);
    max.setHours(0, 0, 0, 0);

    return selected >= min && selected <= max;
  }

  function toggleComplete(id: number) {
    if (!auth.currentUser) return;

    const todo = auth.currentUser.todos.find((t) => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  function filteredTodos(tab: string) {
    const list = todos.value.slice(); // copy to avoid mutating original

    switch (tab) {
      case "pending":
        return list
          .filter((t) => !t.completed && t.dueDate)
          .sort(
            (a, b) =>
              new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime(),
          );

      case "overdue":
        return list
          .filter(
            (t) => !t.completed && t.dueDate && new Date(t.dueDate) < today,
          )
          .sort(
            (a, b) =>
              new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime(),
          );

      case "completed":
        return list.filter((t) => t.completed);

      case "noDue":
        return list.filter((t) => !t.completed && !t.dueDate);

      default:
        return list;
    }
  }

  return {
    todos,
    addTodo,
    removeTodo,
    editTodo,
    isValidDate,
    updateDueDate,
    toggleComplete,
    filteredTodos,
  };
});
