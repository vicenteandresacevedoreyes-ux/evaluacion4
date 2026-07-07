import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);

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
      setItems([...items, { id: Date.now(), value }]);
    }
  };

  const deleteItem = (id) => {
    // Pedir confirmación antes de borrar el elemento
    const seguro = window.confirm("¿Estás seguro de que deseas eliminar este elemento?");
    if (seguro) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  return (
    <div className="App">
      <h1>CRUD con LocalStorage</h1>
      
      {/* Contador: muestra la cantidad total de elementos de la lista */}
      <p className="item-counter" style={{ textAlign: 'center', color: '#718096', marginBottom: '20px', fontWeight: '500' }}>
        Total de elementos: {items.length}
      </p>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit} 
      />
      <List 
        items={items}
        deleteItem={deleteItem} 
        editItem={editItem} 
      />
    </div>
  );
}

export default App;