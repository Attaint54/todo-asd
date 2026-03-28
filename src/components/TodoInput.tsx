import { useState } from 'react';
import { Plus } from 'lucide-react';
import './TodoInput.css';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          id="todo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          autoComplete="off"
        />
        <label htmlFor="todo-input">New Task</label>
        <div className="input-highlight"></div>
      </div>
      <button 
        type="submit" 
        className={`submit-btn ${text.trim() ? 'active' : ''}`}
        disabled={!text.trim()}
        aria-label="Add task"
      >
        <Plus size={20} strokeWidth={2.5} />
      </button>
    </form>
  );
}
