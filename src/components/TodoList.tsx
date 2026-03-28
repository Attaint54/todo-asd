import type { Todo } from '../types/Todo';
import { TodoItem } from './TodoItem';
import { CheckCircle2 } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)', animation: 'slideDown var(--transition-spring)' }}>
        <CheckCircle2 size={48} strokeWidth={1} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
        <p style={{ fontSize: '1.1rem' }}>All caught up!</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Take a break or add a new task.</p>
      </div>
    );
  }

  // Define pending and completed
  const pendingTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div className="todo-list">
      <ul style={{ listStyle: 'none' }}>
        {pendingTodos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onToggle={onToggle} 
            onDelete={onDelete} 
          />
        ))}
        {completedTodos.length > 0 && (
          <div style={{ marginTop: '2rem', animation: 'scaleIn var(--transition-fast)' }}>
            <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem', paddingLeft: '0.5rem' }}>
              Completed - {completedTodos.length}
            </h3>
            {completedTodos.map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onToggle={onToggle} 
                onDelete={onDelete} 
              />
            ))}
          </div>
        )}
      </ul>
    </div>
  );
}
