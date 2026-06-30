import React from 'react';

function Item({ item, deleteItem, editItem }) {
  return (
    <li className="crud-item">
      <span className="item-text">{item.value}</span>
      <div className="button-group">
        <button onClick={() => editItem(item)} className="btn-edit">
          Editar
        </button>
        <button onClick={() => deleteItem(item.id)} className="btn-delete">
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default Item;

