import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/features/tasks/taskSlice";
import { nanoid } from "nanoid";

const TaskForm = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;
    dispatch(addTask({ id: nanoid(), text: text.trim(), completed: false }));
    setText("");
  };
  return (
    <form className=" flex items-center gap-2 mb-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add new task"
        className=" p-2 border-2 rounded-md flex-1 font-bold"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        className=" bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
