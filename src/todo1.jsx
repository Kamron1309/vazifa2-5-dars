// components/TodoList.js
import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ tasks, onToggleTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="w-full md:w-3/5 p-6">
        <div className="todo-list max-h-96 overflow-y-auto pr-1">
          <div className="empty-state text-center py-10 px-5 text-gray-500">
            <i className="fas fa-clipboard-list text-5xl opacity-50 mb-4"></i>
            <p className="text-lg">No tasks found. Try changing your filters or add a new task!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full md:w-3/5 p-6">
      <div className="todo-list max-h-96 overflow-y-auto pr-1">
        {tasks.map(task => (
          <TodoItem 
            key={task.id} 
            task={task} 
            onToggle={onToggleTask} 
            onDelete={onDeleteTask} 
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;