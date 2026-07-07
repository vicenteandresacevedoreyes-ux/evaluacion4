import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(items.map(item => item.id === itemToEdit.id ? { ...item, value } : item));
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

  const deleteItem = (id) => {
    const seguro = window.confirm("¿Estás seguro de que deseas eliminar este elemento?");
    if (seguro) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  const toggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const clearAllItems = () => {
    const seguro = window.confirm("¿Estás seguro de que deseas borrar todos los elementos pendientes? Los completados no se borrarán.");
    if (seguro) {
      setItems(items.filter(item => item.completed));
    }
  };

  const filteredItems = items.filter(item => 
    item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const hasPendingItems = items.some(item => !item.completed);

  return (
    <div className="App">
      <h1>CRUD con LocalStorage</h1>
      
      <p className="item-counter" style={{ textAlign: 'center', color: '#718096', marginBottom: '20px', fontWeight: '500' }}>
        Total de elementos: {items.length}
      </p>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="🔍 Buscar elementos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="crud-input"
          style={{ width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit} 
      />

      <List 
        items={filteredItems}
        deleteItem={deleteItem} 
        editItem={editItem}
        toggleComplete={toggleComplete}
      />

      {hasPendingItems && (
        <button onClick={clearAllItems} className="btn-clear-all">
          Borrar todos los elementos
        </button>
      )}
    </div>
  );
}

export default App;