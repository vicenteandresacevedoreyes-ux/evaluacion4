import React from 'react';

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li className="crud-item">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
        <input 
          type="checkbox" 
          checked={item.completed} 
          onChange={() => toggleComplete(item.id)} 
          style={{ cursor: 'pointer', transform: 'scale(1.2)' }}
        />
        <span className={`item-text ${item.completed ? 'completed' : ''}`}>
          {item.value}
        </span>
      </div>
      
      <div className="button-group">
        <button onClick={() => editItem(item)} className="btn-edit" disabled={item.completed}>
          Editar
        </button>
        <button onClick={() => deleteItem(item.id)} className="btn-delete" disabled={item.completed}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default Item;