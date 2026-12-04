import { useMemo, useState } from 'react'
import { ArrowLeft, Coffee, Leaf, Plus, Minus, Utensils } from 'lucide-react'

const sizes = [
  { name: 'Large', price: 80 },
  { name: 'Medium', price: 65 },
  { name: 'Small', price: 55 },
]

export default function App() {
  const [selectedSize, setSelectedSize] = useState('Medium')
  const [quantity, setQuantity] = useState(1)
  const [showMessage, setShowMessage] = useState(false)

  const selected = sizes.find((size) => size.name === selectedSize)
  const total = useMemo(() => selected.price * quantity, [selected, quantity])

  const changeQuantity = (amount) => {
    setQuantity((current) => Math.max(1, Math.min(99, current + amount)))
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark" aria-label="Coffee shop"><Coffee size={24} /></div>
        <h1>Product Details</h1>
        <button className="back-icon" onClick={() => setShowMessage(true)} aria-label="Go back">
          <ArrowLeft size={22} />
        </button>
      </header>

      <section className="product">
        <div className="photo-wrap">
          <img src={`${import.meta.env.BASE_URL}cappuccino.jpg`} alt="Freshly brewed cappuccino with latte art" />
        </div>

        <div className="product-meta">
          <span className="fresh-badge">Freshly Brewed <Leaf size={15} /></span>
          <span className="category">Hot Coffee</span>
        </div>

        <div className="product-heading">
          <h2>Cappuccino</h2>
          <p className="price">EGP {selected.price.toFixed(2)}</p>
        </div>

        <div className="rule" />

        <section className="description">
          <h3>Description</h3>
          <p>Rich espresso with steamed milk and a smooth layer of milk foam. Your perfect coffee moment starts here.</p>
        </section>

        <section className="size-section">
          <h3>Select Size</h3>
          <div className="size-options">
            {sizes.map((size) => (
              <button
                key={size.name}
                className={`size-card ${selectedSize === size.name ? 'active' : ''}`}
                onClick={() => setSelectedSize(size.name)}
                aria-pressed={selectedSize === size.name}
              >
                <Coffee size={25} strokeWidth={1.8} />
                <strong>{size.name}</strong>
                <span>EGP {size.price}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="quantity-section">
          <div className="quantity-control">
            <button onClick={() => changeQuantity(1)} aria-label="Increase quantity"><Plus size={18} /></button>
            <span aria-live="polite">{quantity}</span>
            <button onClick={() => changeQuantity(-1)} aria-label="Decrease quantity" disabled={quantity === 1}><Minus size={18} /></button>
          </div>
          <div className="quantity-copy">
            <h3>Quantity</h3>
            <p>How many do you want?</p>
          </div>
        </section>

        <div className="rule bottom-rule" />

        <footer className="checkout">
          <button className="menu-button" onClick={() => setShowMessage(true)}>
            Back to Menu <Utensils size={17} />
          </button>
          <div className="total">
            <span>Total Price</span>
            <strong>EGP {total.toFixed(2)}</strong>
          </div>
        </footer>
        {showMessage && (
          <div className="toast" role="status">
            Menu navigation can be connected to your menu page.
            <button onClick={() => setShowMessage(false)} aria-label="Close message">×</button>
          </div>
        )}
      </section>
    </main>
  )
}
