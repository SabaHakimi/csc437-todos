import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function TodoItem({ id, name, isComplete, onToggle, onDelete }) {
    return (
        <li className="flex items-center gap-2">
            <label>
                <input
                    type="checkbox"
                    checked={isComplete}
                    onChange={() => onToggle(id)}
                />
                {" "}{name}
            </label>
            <FontAwesomeIcon
                icon={faTrash}
                className="text-gray-400 cursor-pointer"
                title="Delete task"
                onClick={() => onDelete(id)}
            />
        </li>
    );
}

export default TodoItem;
