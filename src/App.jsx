// App.js
import React, { useState } from 'react';
import TodoHeader from './components/TodoHeader';
import TodoSidebar from './components/TodoSidebar';
import TodoList from './components/TodoList';
import TodoFooter from './components/TodoFooter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn ReactJS basics", completed: false, createdAt: "Jun 12, 2023", updatedAt: "Jun 13, 2023" },
    { id: 2, text: "Practice ReactJS", completed: false, createdAt: "Jun 13, 2023", updatedAt: "" },
    { id: 3, text: "Learn Redux", completed: true, createdAt: "Jun 10, 2023", updatedAt: "Jun 15, 2023" },
    { id: 4, text: "Code portfolio in React", completed: false, createdAt: "Jun 14, 2023", updatedAt: "" },
    { id: 5, text: "Learn React Native", completed: false, createdAt: "Jun 15, 2023", updatedAt: "" }
  ]);
  
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'active' && !task.completed) || 
                         (filter === 'completed' && task.completed);
    
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const addTask = (text) => {
    if (text.trim() !== '') {
      const newTask = {
        id: tasks.length + 1,
        text: text.trim(),
        completed: false,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        updatedAt: ""
      };
      
      setTasks([...tasks, newTask]);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
          updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };
      }
      return task;
    }));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const deleteAll = () => {
    setTasks([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6a11cb] to-[#2575fc] p-5 flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white bg-opacity-95 rounded-2xl shadow-xl overflow-hidden backdrop-filter backdrop-blur-sm">
        <TodoHeader />
        
        <div className="flex flex-col md:flex-row">
          <TodoSidebar 
            progress={progress}
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            onFilterChange={setFilter}
            onSearchChange={setSearchTerm}
            onAddTask={addTask}
          />
          
          <TodoList 
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />
        </div>
        
        <TodoFooter 
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          onClearCompleted={clearCompleted}
          onDeleteAll={deleteAll}
        />
      </div>
    </div>
  );
}

export default App;
