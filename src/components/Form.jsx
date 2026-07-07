import React, { useState, useEffect } from 'react';

function Form({ addOrUpdateItem, itemToEdit }) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (itemToEdit) {
      setInputValue(itemToEdit.value);
    } else {
      setInputValue("");
    }
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addOrUpdateItem(inputValue);
      setInputValue("");
    } else {
      alert("Por favor, ingresa un texto válido. No se permiten elementos vacíos.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className='crud-form'>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className='crud-input'
        placeholder="Escribe algo..."
     />
      <button type="submit" className='btn-submit'>
        {itemToEdit ? 'Actualizar' : 'Agregar'}
      </button>
     </form>
  );
}

export default Form;