import { useState } from "react";
import { nanoid } from "nanoid";
import AddTaskForm from "./AddTaskForm";
import TodoItem from "./TodoItem";
import Modal from "./Modal";

const INITIAL_TASKS = [
    { id: "todo-0", name: "Eat", isComplete: true },
    { id: "todo-1", name: "Sleep", isComplete: false },
    { id: "todo-2", name: "Repeat", isComplete: false },
];

function App() {
    const [tasks, setTasks] = useState(INITIAL_TASKS);
    const [isModalOpen, setIsModalOpen] = useState(false);

    function addTask(name) {
        const newTask = { id: nanoid(), name, isComplete: false };
        setTasks([...tasks, newTask]);
        setIsModalOpen(false);
    }

    function toggleTaskCompleted(id) {
        const updatedTasks = tasks.map((task) => {
            if (id === task.id) {
                return { ...task, isComplete: !task.isComplete };
            }
            return task;
        });
        setTasks(updatedTasks);
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    return (
        <main className="m-4">
            <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 active:bg-blue-700"
            >
                Add Task
            </button>

            <Modal
                headerLabel="Add Task"
                isOpen={isModalOpen}
                onCloseRequested={() => setIsModalOpen(false)}
            >
                <AddTaskForm onNewTask={addTask} />
            </Modal>

            <section className="mt-4">
                <h1 className="text-xl font-bold">To do</h1>
                <ul>
                    {tasks.map((task) => (
                        <TodoItem
                            key={task.id}
                            id={task.id}
                            name={task.name}
                            isComplete={task.isComplete}
                            onToggle={toggleTaskCompleted}
                            onDelete={deleteTask}
                        />
                    ))}
                </ul>
            </section>
        </main>
    );
}

export default App;
