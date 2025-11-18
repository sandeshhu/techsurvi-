'use client';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <button
      onClick={handleAddToCart}
      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      Add to Cart
    </button>
  );
}
