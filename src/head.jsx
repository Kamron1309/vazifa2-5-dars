// components/TodoHeader.js
import React from 'react';

const TodoHeader = () => {
  return (
    <header className="bg-gradient-to-r from-[#4a69bd] to-[#6a89cc] text-white py-6 text-center relative">
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#1e3c72] to-[#2a5298]"></div>
      <h1 className="text-3xl font-bold mb-2 drop-shadow-md">
        <i className="fas fa-tasks mr-2"></i> Todo Master
      </h1>
      <p className="text-base opacity-90">Organize your tasks efficiently</p>
    </header>
  );
};

export default TodoHeader;