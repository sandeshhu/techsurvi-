'use client';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';
import Image from 'next/image';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return <div className="text-center py-20 text-gray-500 text-xl">Your cart is empty.</div>;
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Cart Items List */}
      <div className="lg:col-span-2 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-4 bg-white p-4 rounded-lg shadow-sm border">
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image src={item.image} alt={item.title} fill className="object-contain" />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between">
                <h3 className="font-medium line-clamp-1">{item.title}</h3>
                <button 
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <div className="flex justify-between items-end">
                <div className="flex items-center border rounded-md">
                  <button 
                     onClick={() => dispatch(updateQuantity({id: item.id, quantity: item.quantity - 1}))}
                     className="px-2 py-1 hover:bg-gray-100"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 font-medium">{item.quantity}</span>
                  <button 
                     onClick={() => dispatch(updateQuantity({id: item.id, quantity: item.quantity + 1}))}
                     className="px-2 py-1 hover:bg-gray-100"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Checkout Summary */}
      <div className="bg-white p-6 rounded-lg shadow-sm border h-fit">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="flex justify-between text-lg font-bold border-t pt-4">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="w-full bg-black text-white mt-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition">
          Checkout
        </button>
      </div>
    </div>
  );
}