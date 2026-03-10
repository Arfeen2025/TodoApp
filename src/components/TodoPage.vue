<template class="">
  <div class="page-body">
    <div class="app-header">
      <h4 class="m-0">Todo Dashboard</h4>

      <MDBBtn color="secondary" size="sm" @click="auth.logout"> Logout </MDBBtn>
    </div>
    <div class="page-wrapper">
      <MDBContainer class="vh-100" v-if="auth.currentUser">
        <MDBRow>
          <!-- LEFT SIDE : CREATE TASK -->
          <MDBCol md="4" sm="12" class="form-column">
            <MDBCard class="p-1 sticky-form">
              <MDBCardHeader class="border-0">
                <h5 class="mb-2">Create Task</h5></MDBCardHeader
              >

              <!-- Task Input -->
              <MDBCardBody>
                <MDBInput label="Task" v-model="task" class="mb-3" />

                <!-- Date Input -->
                <MDBInput
                  type="date"
                  label="Due Date"
                  v-model="dueDate"
                  :min="minDate"
                  :max="maxDate"
                  class="mb-1 mt-2"
                />

                <div class="text-danger small mt-3 mb-3">
                  {{ dateError }}
                </div>
              </MDBCardBody>
              <!-- Buttons -->
              <MDBCardFooter class="border-0">
                <div class="d-flex justify-content-end gap-3">
                  <MDBBtn color="secondary" @click="cancelCreate">
                    Cancel
                  </MDBBtn>

                  <MDBBtn color="success" @click="createTodo"> Create </MDBBtn>
                </div>
              </MDBCardFooter>
            </MDBCard>
          </MDBCol>

          <!-- RIGHT SIDE : TASK LIST -->
          <MDBCol md="8" sm="12">
            <h4 class="mb-3 your-task">Your Tasks</h4>
            <MDBCard class="shadow px-3 scrollable-card">
              <!-- <h5 class="mb-3 your-task">Your Tasks</h5> -->

              <!-- Tabs -->
              <MDBTabs v-model="activeTab">
                <MDBTabNav class="mb-3 mt-0 sticky-tabs">
                  <MDBTabItem tabId="all">All ({{ allCount }})</MDBTabItem>
                  <MDBTabItem tabId="pending"
                    >Pending ({{ pendingCount }})</MDBTabItem
                  >
                  <MDBTabItem tabId="completed"
                    >Completed ({{ completedCount }})</MDBTabItem
                  >
                  <MDBTabItem tabId="overdue"
                    >Overdue ({{ overdueCount }})</MDBTabItem
                  >
                  <MDBTabItem tabId="noDue"
                    >No Due ({{ noDueCount }})</MDBTabItem
                  >
                </MDBTabNav>

                <MDBTabContent>
                  <MDBRow v-if="filterTodo.length">
                    <MDBCol
                      col="6"
                      v-for="todo in filterTodo"
                      :key="todo.id"
                      class="mb-4"
                    >
                      <TodoCard
                        class="todo-card"
                        :todo="todo"
                        :currentId="currentId"
                        :newTask="newTask"
                        :activeTab="activeTab"
                        @setEditing="setEditing"
                        @cancelEditing="cancelEditing"
                        @remove="todoStore.removeTodo"
                      />
                    </MDBCol>
                  </MDBRow>
                  <div v-else class="no-task">No task</div>
                </MDBTabContent>
              </MDBTabs>
            </MDBCard>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardFooter,
  MDBCardHeader,
  MDBCol,
  MDBContainer,
  MDBInput,
  MDBRow,
  MDBTabContent,
  MDBTabItem,
  MDBTabNav,
  MDBTabs,
} from "mdb-vue-ui-kit";
import { useAuthStore } from "../stores/authStore";
import TodoCard from "../components/TodoCard.vue";
import { useTodoStore } from "../stores/todoStore";

const auth = useAuthStore();
const todoStore = useTodoStore();
const task = ref<string>("");
const dueDate = ref<string>("");
const currentId = ref<number>(-1);
const newTask = ref<string>("");
const activeTab = ref<string>("all");

const currentYear = new Date().getFullYear();

const minDate = `${currentYear}-01-01`;
const maxDate = `${currentYear}-12-31`;
const dateError = ref<string>("");
const filterTodo = computed(() => todoStore.filteredTodos(activeTab.value));
const allCount = computed(() => todoStore.filteredTodos("all").length);
const pendingCount = computed(() => todoStore.filteredTodos("pending").length);
const completedCount = computed(
  () => todoStore.filteredTodos("completed").length,
);
const overdueCount = computed(() => todoStore.filteredTodos("overdue").length);
const noDueCount = computed(() => todoStore.filteredTodos("noDue").length);
function createTodo() {
  if (!todoStore.isValidDate(dueDate.value)) {
    dateError.value = `Due date must be within the year ${currentYear}.`;
    return;
  }

  if (!task.value.trim()) return;

  todoStore.addTodo(task.value, dueDate.value); // value can be empty/null

  task.value = "";
  dueDate.value = "";
}
const cancelCreate = () => {
  task.value = "";
  dueDate.value = "";
};

//-- helper--

watch(dueDate, () => {
  dateError.value = "";
});
function setEditing(id: number) {
  currentId.value = id;
}

function cancelEditing() {
  currentId.value = -1;
}
</script>

<style scoped>
.page-wrapper {
  padding: 32px 24px;
  flex: 1;
  overflow: hidden;
  /* max-width: 1200px;
  margin: auto; */
}
.sticky-form {
  position: sticky;
  margin-top: 35%;
  z-index: 10;
  border: none;
  border-radius: 12px;
}

.sticky-tabs {
  position: sticky;
  top: 0px; /* distance from viewport top */
  background-color: #fff;
  /* background-color: transparent !important; */
  z-index: 10; /* stay above tasks */
  padding: 0;
  text-shadow: 0 0 3px rgba(255, 255, 255, 0.8);
  align-items: center;
  justify-content: center;
  /* /* padding-top: 8px; */
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 150;
  background: white;
  padding: 12px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
}
.page-body {
  background: #f7f9fc;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.MDBRow {
  gap: 20px;
}
.todo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
}
html {
  scroll-behavior: smooth;
}

.your-task {
  /* position: sticky;
    top: 50px;
    z-index: 10; */
  text-align: center;
}
.scrollable-card {
  height: 80vh;
  overflow-y: auto;
  overflow-x: hidden;
  margin-left: 10mm;
}

.no-task {
  text-align: center;
  padding: 40px 0;
  color: #6c757d;
  font-size: 20px;
}
</style>
