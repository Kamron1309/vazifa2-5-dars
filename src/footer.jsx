// components/TodoFooter.js
import React from 'react';

const TodoFooter = ({ totalTasks, completedTasks, onClearCompleted, onDeleteAll }) => {
  return (
    <footer className="flex flex-col sm:flex-row justify-between items-center bg-gray-50 p-5 border-t border-gray-200 gap-4">
      <div>
        <span className="text-gray-700">
          {totalTasks - completedTasks} tasks to do, {completedTasks} completed
        </span>
      </div>
      <div className="flex gap-3">
        <button 
          onClick={onClearCompleted}
          className="delete-all px-4 py-2 bg-red-400 text-white font-semibold rounded-xl flex items-center gap-2 hover:bg-red-500 transition-colors shadow-md hover:shadow-lg"
        >
          <i className="fas fa-check-circle"></i> Clear Completed
        </button>
        <button 
          onClick={onDeleteAll}
          className="delete-completed px-4 py-2 bg-red-500 text-white font-semibold rounded-xl flex items-center gap-2 hover:bg-red-600 transition-colors shadow-md hover:shadow-lg"
        >
          <i className="fas fa-trash"></i> Delete All
        </button>
      </div>
    </footer>
  );
};

export default TodoFooter;