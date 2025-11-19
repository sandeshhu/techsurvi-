'use client';
import Link from 'next/link';
import { ShoppingCart, Store } from 'lucide-react';
import { useSelector } from 'react-redux';
// If you have issues with @/, use: import { RootState } from '../redux/store';
import { RootState } from '@/redux/store'; 

export default function Navbar() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <Store />
          <span>sandeshop</span>
        </Link>
        <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 p-2 rounded-md text-sm font-large">
          product
        </Link>
        <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition">
          <ShoppingCart className="w-6 h-6 text-gray-700" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}