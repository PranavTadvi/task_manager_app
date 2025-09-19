import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteTask,
  editTask,
  setSearchFilter,
  setStatusFilter,
  toggoleComplete,
} from "../redux/features/tasks/taskSlice";

const TaskList = () => {
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  console.log(tasks);
  const filteredTasks = tasks
    .filter((task) => {
      if (filter.status === "completed") return task.completed;
      if (filter.status === "pending") return !task.completed;
      return true;
    })
    .filter((task) =>
      task.text.toLowerCase().includes(filter.search.toLowerCase())
    );

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };
  const handleEditSave = (id) => {
    if (editText.trim()) {
      dispatch(editTask({ id, newText: editText.trim() }));
      setEditId(null);
      setEditText("");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder=" Search tasks"
        value={filter.search}
        onChange={(e) => dispatch(setSearchFilter(e.target.value))}
        className=" w-full p-2 border rounded mb-4"
      />
      <div className=" flex gap-4 mb-4">
        {["all", "completed", "pending"].map((status) => (
          <button
            className={`px-5 py-2 rounded border ${
              filter.status === status ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => dispatch(setStatusFilter(status))}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>
      <ul className=" space-y-2">
        {filteredTasks.length === 0 && <p>No tasks found.</p>}
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className=" flex items-center justify-between p-3 border rounded "
          >
            <div className=" flex items-center gap-2 ">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={(e) => dispatch(toggoleComplete(task.id))}
                className=" border rounded px-2"
              />
              {editId === task.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className=" border rounded px-2"
                />
              ) : (
                <span
                  className={
                    task.completed ? " line-through text-gray-500" : ""
                  }
                >
                  {task.text}
                </span>
              )}
            </div>
            <div className=" flex  gap-2">
              {editId === task.id ? (
                <button
                  className=" text-green-600 hover:underline cursor-pointer"
                  onClick={() => handleEditSave(task.id)}
                >
                  Save
                </button>
              ) : (
                <button
                  className=" text-blue-600 hover:underline cursor-pointer"
                  onClick={(e) => {
                    handleEdit(task.id, task.text);
                  }}
                >
                  Edit
                </button>
              )}
              <button
                className=" text-red-500 hover:underline cursor-pointer"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
