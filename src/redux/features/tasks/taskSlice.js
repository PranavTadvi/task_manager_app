import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("demoTasks");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

const saveTasksToLocalStorage = (tasks) => {
  localStorage.setItem("demoTasks", JSON.stringify(tasks));
};

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: loadFromLocalStorage(),
    filter: {
      status: "all",
      search: "",
    },
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      saveTasksToLocalStorage(state.tasks);
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveTasksToLocalStorage(state.tasks);
    },
    toggoleComplete: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);

      if (task) task.completed = !task.completed;
      saveTasksToLocalStorage(state.tasks);
    },
    editTask: (state, action) => {
      const { id, newText } = action.payload;
      const task = state.tasks.find((task) => task.id === id);

      if (task) task.text = newText;
      saveTasksToLocalStorage(state.tasks);
    },

    setStatusFilter: (state, action) => {
      state.filter.status = action.payload;
    },
    setSearchFilter: (state, action) => {
      state.filter.search = action.payload;
    },
  },
});

export const {
  addTask,
  deleteTask,
  toggoleComplete,
  editTask,
  setStatusFilter,
  setSearchFilter,
} = taskSlice.actions;

export default taskSlice.reducer;
