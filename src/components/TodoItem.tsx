import { Check, Trash2 } from 'lucide-react';
import type { Todo } from '../types/Todo';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const isCompleted = todo.completed;

  return (
    <li className={`todo-item ${isCompleted ? 'completed' : ''}`}>
      <label className="checkbox-container">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(todo.id)}
        />
        <span className="custom-checkbox">
          <Check className="check-icon" size={14} strokeWidth={3} />
        </span>
      </label>
      
      <span className="todo-text">
        {todo.text}
      </span>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
        aria-label="Delete task"
        title="Delete task"
      >
        <Trash2 size={18} strokeWidth={2} />
      </button>
    </li>
  );
}
