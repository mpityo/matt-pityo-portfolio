import React from 'react';

export default function Nav3D({ categories, currentCategory, setCurrentCategory }) {
  return (
    <div className="nav-3d-overlay">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => setCurrentCategory(category)}
          className={`nav-3d-button ${currentCategory === category ? 'active' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}