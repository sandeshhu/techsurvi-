import Link from 'next/link';
import Image from 'next/image';

interface ProductProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({ id, title, price, image, category }: ProductProps) {
  return (
    <Link href={`/product/${id}`} className="group block border rounded-lg p-4 hover:shadow-lg transition bg-white">
      <div className="relative h-64 w-full mb-4">
        <Image src={image} alt={title} fill className="object-contain group-hover:scale-105 transition duration-300" />
      </div>
      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{category}</p>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 h-10">{title}</h3>
        <p className="text-lg font-bold text-blue-600">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
}