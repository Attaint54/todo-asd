import { useState, useEffect } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { useTodos } from './hooks/useTodos';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch visually if SSR, but mainly just for smooth load

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Master</h1>
        <p>Stay productive, organized, and focused.</p>
      </header>
      
      <main>
        <TodoInput onAdd={addTodo} />
        <TodoList 
          todos={todos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
        />
      </main>
    </div>
  );
}

export default App;
