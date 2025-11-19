import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface ProductProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({ id, title, price, image, category }: ProductProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Link href={`/product/${id}`} className="group block border rounded-lg p-4 hover:shadow-lg transition bg-white">
      <div className="relative h-64 w-full mb-4 bg-gray-100 rounded">
        {!imageError ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain group-hover:scale-105 transition duration-300"
            onError={() => setImageError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-200 text-gray-400">
            <span>Image not available</span>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{category}</p>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 h-10">{title}</h3>
        <p className="text-lg font-bold text-blue-600">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
}