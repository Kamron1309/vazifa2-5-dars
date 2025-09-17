// components/TodoSidebar.js
import React, { useState } from 'react';

const TodoSidebar = ({ progress, totalTasks, completedTasks, onFilterChange, onSearchChange, onAddTask }) => {
  const [newTaskText, setNewTaskText] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const handleAddTask = () => {
    onAddTask(newTaskText);
    setNewTaskText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <div className="w-full md:w-2/5 bg-gray-50 p-6 border-r border-gray-200">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..." 
            className="flex-1 px-5 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all" 
          />
          <button 
            onClick={handleAddTask}
            className="px-5 py-3 bg-primary-500 text-white font-semibold rounded-xl cursor-pointer transition-all hover:bg-primary-600 hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <i className="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 mb-6">
        <button 
          onClick={() => handleFilterClick('all')}
          className={`filter-btn flex items-center gap-3 ${activeFilter === 'all' ? 'bg-primary-100 text-primary-500 shadow-md' : 'bg-transparent text-gray-600'} px-5 py-3 text-left rounded-xl transition-all`}
        >
          <i className="fas fa-list text-xl w-6"></i> All Tasks
        </button>
        <button 
          onClick={() => handleFilterClick('active')}
          className={`filter-btn flex items-center gap-3 ${activeFilter === 'active' ? 'bg-primary-100 text-primary-500 shadow-md' : 'bg-transparent text-gray-600'} px-5 py-3 text-left rounded-xl transition-all hover:bg-gray-100`}
        >
          <i className="fas fa-circle text-xl w-6"></i> To Do
        </button>
        <button 
          onClick={() => handleFilterClick('completed')}
          className={`filter-btn flex items-center gap-3 ${activeFilter === 'completed' ? 'bg-primary-100 text-primary-500 shadow-md' : 'bg-transparent text-gray-600'} px-5 py-3 text-left rounded-xl transition-all hover:bg-gray-100`}
        >
          <i className="fas fa-check-circle text-xl w-6"></i> Completed
        </button>
      </div>
      
      <div className="mb-6">
        <div className="flex items-center bg-white rounded-xl px-4 py-2 shadow-sm">
          <i className="fas fa-search text-gray-500 text-lg"></i>
          <input 
            type="text" 
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..." 
            className="w-full px-3 py-3 border-none focus:outline-none focus:ring-0" 
          />
        </div>
      </div>
      
      <div className="bg-white p-5 rounded-xl mb-6 shadow-sm">
        <div className="flex justify-between mb-2 text-sm text-gray-600">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="progress-fill h-full bg-gradient-to-r from-[#4a69bd] to-[#6a89cc] rounded-full" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>{totalTasks} tasks</span>
          <span>{completedTasks} completed</span>
        </div>
      </div>
    </div>
  );
};

export default TodoSidebar;