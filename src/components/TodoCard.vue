<template>
  <MDBCard
    class="shadow-lg w-100 d-flex flex-column task-card"
    :style="{
      backgroundColor: todo.completed ? '#D4D5D8' : '#fffff2' /*'#f4f5f5'*/,
      minHeight: '200px',
      borderRadius: '15px',
      transition: 'all 0.2s ease',
    }"
  >
    <MDBCardHeader class="text-muted mb-1 border-0">
      <!-- Due Date Section -->
      <div class="mt-2">
        <!-- Display Mode -->
        <span
          v-if="!editingDate"
          @click="startEditingDate"
          :class="dueDateClass"
          style="cursor: pointer"
        >
          {{ todo.dueDate ? `Due: ${todo.dueDate}` : "Set Due Date" }}
        </span>

        <!-- Edit Mode -->
        <input
          v-else-if="editingDate"
          type="date"
          v-model="editableDueDate"
          class="form-control form-control-sm mt-1"
          style="width: auto; display: inline-block"
          :min="minDate"
          :max="maxDate"
          @change="saveDueDate"
          @blur="saveDueDate"
        />
        <!-- Badge -->
        <div class="badge-container d-flex gap-2 align-items-center">
          <span
            v-if="todo.completed && activeTab !== 'completed'"
            class="badge bg-success"
            >Completed</span
          >
          <span v-else-if="isToday" class="badge bg-warning text-dark"
            >Today</span
          >
          <span
            v-else-if="isOverdue && activeTab !== 'overdue'"
            class="badge bg-danger"
            >Overdue</span
          >
        </div>
      </div>
    </MDBCardHeader>
    <MDBCardBody class="d-flex flex-column px-4 py-3">
      <div class="flex-grow-1 task-container">
        <div class="d-flex align-items-center gap-3">
          <MDBCardText
            v-if="currentId !== todo.id"
            style="min-width: 0"
            :class="
              todo.completed ? 'text-decoration-line-through text-muted' : ''
            "
            class="mb-0 flex-grow-1 text-break"
          >
            {{ todo.task }}
          </MDBCardText>

          <MDBInput
            v-if="currentId === todo.id"
            v-model="newTaskInput"
            label="Task"
            class="flex-grow-1"
            style="min-width: 0"
          />

          <MDBCheckbox
            v-if="currentId !== todo.id"
            v-model="todo.completed"
            class="ms-3"
          />
        </div>
      </div>

      <div class="mt-3 d-flex justify-content-end">
        <!-- <MDBCardFooter> -->

        <MDBBtn
          v-if="!todo.completed"
          size="sm"
          :color="todo.id === currentId ? 'success' : 'warning'"
          @click="handleEdit"
        >
          {{ todo.id === currentId ? "Save" : "Edit" }}
        </MDBBtn>

        <MDBBtn
          size="sm"
          class="me-2"
          :color="todo.id === currentId ? 'secondary' : 'danger'"
          @click="onRemove(todo.id)"
        >
          {{ todo.id === currentId ? "Cancel" : "Delete" }}
        </MDBBtn>
        <!-- </MDBCardFooter> -->
      </div>
    </MDBCardBody>
  </MDBCard>
</template>

<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from "vue";
import type { Todo } from "../classes/Todo";
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardFooter,
  MDBCardHeader,
  MDBCardText,
  MDBCheckbox,
  MDBInput,
} from "mdb-vue-ui-kit";
import { useTodoStore } from "../stores/todoStore";

const todoStore = useTodoStore();
const props = defineProps<{
  todo: Todo;
  currentId: number;
  newTask: string;
  activeTab: string;
}>();

const emit = defineEmits<{
  (e: "remove", id: number): void;
  (e: "setEditing", id: number): void;
  (e: "cancelEditing"): void;
}>();

const newTaskInput = ref<string>("");
const currentYear = new Date().getFullYear();

const minDate = `${currentYear}-01-01`;
const maxDate = `${currentYear}-12-31`;

function handleEdit() {
  if (props.currentId === props.todo.id) {
    todoStore.editTodo(props.todo.id, newTaskInput.value);
    emit("cancelEditing");
  } else {
    emit("setEditing", props.todo.id);
  }
}

function onRemove(id: number) {
  if (props.currentId === id) {
    emit("cancelEditing");
    return;
  }
  const confirmed = confirm("Are you sure you want to remove this task?");
  if (confirmed) {
    emit("remove", id);
  }
}
const today = new Date();
today.setHours(0, 0, 0, 0); // normalize today

const due = props.todo.dueDate ? new Date(props.todo.dueDate) : null;
if (due) due.setHours(0, 0, 0, 0); // normalize due date

// Reactive computed for normalized due date
const dueDateObj = computed(() => {
  if (!props.todo.dueDate) return null;
  const d = new Date(props.todo.dueDate);
  d.setHours(0, 0, 0, 0);
  return d;
});

// Badge reactive computations
const isOverdue = computed(() => {
  return dueDateObj.value
    ? !props.todo.completed && dueDateObj.value < today
    : false;
});

const isToday = computed(() => {
  return dueDateObj.value
    ? !props.todo.completed && dueDateObj.value.getTime() === today.getTime()
    : false;
});

const editingDate = ref(false);
const editableDueDate = ref<string>("");

// Start editing
function startEditingDate() {
  editableDueDate.value = props.todo.dueDate ?? "";
  editingDate.value = true;
}

// Save updated date
function isValidDate(dateString: string): boolean {
  const selected = new Date(dateString);
  selected.setHours(0, 0, 0, 0);

  const min = new Date(minDate);
  const max = new Date(maxDate);

  min.setHours(0, 0, 0, 0);
  max.setHours(0, 0, 0, 0);

  return selected >= min && selected <= max;
}

function saveDueDate() {
  if (!editableDueDate.value) {
    props.todo.dueDate = "";
    editingDate.value = false;
    return;
  }

  if (!isValidDate(editableDueDate.value)) {
    alert(`Due date must be within the year ${currentYear}.`);
    return;
  }

  props.todo.dueDate = editableDueDate.value;
  editingDate.value = false;
}
// Helper functions for due date styling

const dueDateClass = computed(() => {
  if (props.todo.completed) return "text-secondary";

  if (!props.todo.dueDate) return "text-muted";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(props.todo.dueDate);
  due.setHours(0, 0, 0, 0);

  if (due < today) return "text-danger"; // overdue
  if (due.getTime() === today.getTime()) return "text-warning"; // today
  return "text-success"; // future
});
onMounted(() => {
  newTaskInput.value = props.todo.task;
});
// function onEditOrSave(id: number, oldTask: string) {
//   emit("editOrSave", id, newTaskInput.value, oldTask);
// }

watch(
  () => props.currentId,
  (newVal) => {
    if (newVal !== props.todo.id) {
      // editing cancelled or another todo selected
      newTaskInput.value = props.todo.task;
    }
  },
);
</script>

<style scoped>
.due-date-overdue {
  color: #dc3545; /* red for overdue */
  /* font-weight: 600; */
}

.due-date-today {
  color: #fd7e14; /* orange for today */
  /* font-weight: 600; */
}

.due-date-future {
  color: #198754; /* green for future */
  /* font-weight: 600; */
}

.task-container {
  min-height: 60px; /* adjust if needed */
  /* display: flex; */
  align-items: center;
}

.badge {
  font-size: 0.7rem;
  padding: 0.3em 0.5em;
  border-radius: 0.5rem;
}

.badge-container {
  position: absolute;
  top: 12px; /* distance from top of card */
  right: 12px; /* distance from right of card */
  display: flex;
  gap: 4px;
}
.task-card {
  width: auto;
}
</style>
