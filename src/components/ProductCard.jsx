export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-xl"
      />

      <h3 className="mt-3 font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600 text-sm">{product.description}</p>

      <div className="mt-3 flex items-center justify-between">
        <p className="font-bold text-blue-600 text-lg">₹{product.price}</p>
        <span className="text-xs bg-gray-200 px-2 py-1 rounded-lg">
          {product.category}
        </span>
      </div>
    </div>
  );
}
