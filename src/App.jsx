import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      const newItem = {
        id: Date.now(),
        name: inputValue.trim()
      }
      setItems([...items, newItem])
      setInputValue('')
    }
  }

  const handleRemoveItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem()
    }
  }

  return (
    <div className="shopping-cart-container">
      <div className="card">
        <h1 className="title">🛒 Shopping Cart</h1>
        
        <div className="input-section">
          <input
            type="text"
            className="item-input"
            placeholder="Entrez un article..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            className="add-button"
            onClick={handleAddItem}
          >
            Ajouter au panier
          </button>
        </div>

        <div className="items-list">
          {items.length === 0 ? (
            <p className="empty-message">Votre panier est vide</p>
          ) : (
            <ul className="items">
              {items.map((item) => (
                <li key={item.id} className="item">
                  <span className="item-name">{item.name}</span>
                  <button 
                    className="remove-button"
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    Retirer
                  </button>
                </li>
              ))}
            </ul>
          )}
          {items.length > 0 && (
            <div className="items-count">
              {items.length} article{items.length > 1 ? 's' : ''} dans le panier
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

