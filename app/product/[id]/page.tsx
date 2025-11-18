'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';
import { useParams } from 'next/navigation';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error('Failed to fetch product');
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Product not found or failed to load.');
      } finally {
        setLoading(false);
      }
    }
    if (id) getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return <div className="text-center py-12">{error || 'Product not found.'}</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-xl shadow-sm">
      <div className="relative h-96 w-full">
        <Image src={product.image} alt={product.title} fill className="object-contain" />
      </div>
      <div className="space-y-6">
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
          {product.category}
        </span>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between border-t pt-6">
          <span className="text-3xl font-bold text-gray-900">${product.price}</span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
