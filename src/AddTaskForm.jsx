import { useState } from "react";

function AddTaskForm({ onNewTask }) {
    const [taskName, setTaskName] = useState("");

    function handleSubmit() {
        onNewTask(taskName);
        setTaskName("");
    }

    return (
        <div className="flex gap-2">
            <input
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="New task name"
                aria-label="New task name"
                className="border border-gray-300 rounded px-2 py-1"
            />
            <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 active:bg-blue-700"
            >
                Add task
            </button>
        </div>
    );
}

export default AddTaskForm;
