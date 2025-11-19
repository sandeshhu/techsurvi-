'use client';
import React, { useState, useEffect, useReducer, createContext } from 'react';
import { ShoppingCart, Store, Trash2, Plus, Minus, ArrowLeft, Star, Loader2 } from 'lucide-react';

// --- STATE MANAGEMENT ---
const initialState = {
  items: [],
  total: 0,
};

function cartReducer(state: any, action: any): any {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.items.find((item: any) => item.id === action.payload.id);
      let newItems;
      if (existingItem) {
        newItems = state.items.map((item: any) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, quantity: 1 }];
      }
      return {
        items: newItems,
        total: newItems.reduce((sum: any, item: any) => sum + item.price * item.quantity, 0),
      };
    }
    case 'REMOVE_FROM_CART': {
      const newItems = state.items.filter((item: any) => item.id !== action.payload);
      return {
        items: newItems,
        total: newItems.reduce((sum: any, item: any) => sum + item.price * item.quantity, 0),
      };
    }
    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state;
      const newItems = state.items.map((item: any) =>
        item.id === id ? { ...item, quantity } : item
      );
      return {
        items: newItems,
        total: newItems.reduce((sum: any, item: any) => sum + item.price * item.quantity, 0),
      };
    }
    default:
      return state;
  }
}

const CartContext = createContext<any>(null);

// --- NAVBAR COMPONENT ---
const Navbar = ({ onNavigate, cartCount, currentView }: any) => (
  <nav className="bg-white shadow-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <button 
        onClick={() => onNavigate('home')} 
        className="flex items-center gap-2 text-blue-600 font-bold text-xl hover:opacity-80 transition"
      >
        <Store className="w-6 h-6" />
        <span>TechShop</span>
      </button>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center">
          <button 
            onClick={() => onNavigate('home')}
            className={`font-medium transition ${
              currentView === 'home' || currentView === 'product' 
                ? 'text-blue-600' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Products
          </button>
        </div>

        <button 
          onClick={() => onNavigate('cart')} 
          className="relative p-2 hover:bg-gray-100 rounded-full transition"
        >
          <ShoppingCart className="w-6 h-6 text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  </nav>
);

// --- PRODUCT CARD COMPONENT ---
const ProductCard = ({ product, onClick }: any) => (
  <div 
    onClick={() => onClick(product.id)}
    className="group bg-white border rounded-xl p-4 cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col h-full"
  >
    <div className="relative h-48 w-full mb-4 flex items-center justify-center bg-white overflow-hidden">
      <img 
        src={product.image} 
        alt={product.title} 
        className="h-full w-auto object-contain group-hover:scale-110 transition duration-300" 
      />
    </div>
    <div className="flex-1 flex flex-col justify-between">
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">{product.category}</p>
        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-2 leading-snug">{product.title}</h3>
        
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={i < Math.round(product.rating.rate) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.rating.count})</span>
        </div>
      </div>
      <p className="text-lg font-bold text-blue-600 mt-2">${product.price.toFixed(2)}</p>
    </div>
  </div>
);

// --- PRODUCT DETAIL COMPONENT ---
const ProductDetail = ({ product, onBack, onAddToCart }: any) => {
  if (!product) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-black mb-6 font-medium transition"
      >
        <ArrowLeft size={20} /> Back to Products
      </button>
      
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 bg-white p-6 md:p-10 rounded-2xl shadow-sm border">
        <div className="h-80 md:h-96 flex items-center justify-center bg-white p-4 rounded-xl">
          <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
        </div>
        
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              {product.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={i < Math.round(product.rating.rate) ? "fill-current" : "text-gray-300"} />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">{product.rating.rate} / 5.0</span>
            </div>

            <p className="text-gray-600 leading-relaxed text-sm md:text-base">{product.description}</p>
          </div>

          <div className="border-t pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-blue-200 transition transform active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- CART VIEW COMPONENT ---
const CartView = ({ cart, dispatch, onCheckout }: any) => {
  if (cart.items.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingCart className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500">Looks like you haven't added anything yet.</p>
        <button 
          onClick={() => onCheckout('home')} 
          className="mt-6 text-blue-600 font-semibold hover:underline"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 flex-shrink-0 bg-white rounded-md p-2 border">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">{item.title}</h3>
                  <button 
                    onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                    className="text-gray-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex items-center bg-gray-50 rounded-lg border">
                    <button 
                       onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 }})}
                       className="p-2 hover:bg-gray-200 rounded-l-lg transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                    <button 
                       onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 }})}
                       className="p-2 hover:bg-gray-200 rounded-r-lg transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border h-fit">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm text-gray-600 pb-4 border-b">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 mb-6">
            <span>Total</span>
            <span>${cart.total.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => alert('Checkout functionality would go here!')}
            className="w-full bg-black text-white py-3.5 rounded-lg font-bold hover:bg-gray-800 transition shadow-lg active:scale-95"
          >
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function Home() {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [view, setView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to load products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleProductClick = (id) => {
    setSelectedProductId(id);
    setView('product');
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const selectedProduct = products.find(p => p.id === selectedProductId);
  const cartCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <Navbar onNavigate={setView} cartCount={cartCount} currentView={view} />

        <main className="max-w-7xl mx-auto px-4 py-8">
          {loading && (
            <div className="flex flex-col items-center justify-center h-[60vh]">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500 font-medium">Loading amazing products...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-20 text-red-500">
              <p>Error: {error}</p>
              <button onClick={() => window.location.reload()} className="underline mt-2">Retry</button>
            </div>
          )}

          {!loading && !error && (
            <>
              {view === 'home' && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Latest Arrivals</h1>
                    <p className="text-gray-500">Handpicked essentials for you</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onClick={handleProductClick} 
                      />
                    ))}
                  </div>
                </div>
              )}

              {view === 'product' && (
                <ProductDetail 
                  product={selectedProduct} 
                  onBack={() => setView('home')}
                  onAddToCart={handleAddToCart}
                />
              )}

              {view === 'cart' && (
                <CartView 
                  cart={state} 
                  dispatch={dispatch} 
                  onCheckout={setView}
                />
              )}
            </>
          )}
        </main>
      </div>
    </CartContext.Provider>
  );
}
