import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';

async function getProduct(id: string) {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null; // Return null to handle in component
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return <div className="text-center py-12">Product not found or failed to load.</div>;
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