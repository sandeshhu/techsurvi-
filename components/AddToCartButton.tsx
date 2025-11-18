'use client';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';

export default function AddToCartButton({ product }: { product: any }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    }));
    // Simple alert for feedback
    alert("Added to cart!");
  };

  return (
    <button
      onClick={handleAdd}
      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
    >
      Add to Cart
    </button>
  );
}