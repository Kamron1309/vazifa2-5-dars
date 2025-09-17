// components/TodoItem.js
import React from 'react';

const TodoItem = ({ task, onToggle, onDelete }) => {
  const handleCheckboxChange = () => {
    onToggle(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <div className={`todo-item flex items-center p-4 bg-white rounded-xl mb-4 shadow-sm border-l-4 ${task.completed ? 'border-green-500 opacity-85' : 'border-primary-500'} hover:-translate-y-0.5 hover:shadow-md transition-all`}>
      <input 
        type="checkbox" 
        className="todo-checkbox w-5 h-5 mr-4 accent-primary-500 cursor-pointer" 
        checked={task.completed}
        onChange={handleCheckboxChange}
      />
      <div className="flex-1">
        <div className={`todo-text text-base font-medium mb-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
          {task.text}
        </div>
        <div className="todo-date text-xs text-gray-500">
          Added: {task.createdAt} {task.updatedAt ? `| Updated: ${task.updatedAt}` : ''}
        </div>
      </div>
      <div className="flex gap-2">
        <button className="action-btn edit p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-primary-500">
          <i className="fas fa-edit"></i>
        </button>
        <button 
          className="action-btn delete p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-red-500"
          onClick={handleDelete}
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;