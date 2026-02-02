import Image from "next/image";

type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
      <div className="relative w-full h-40 mb-4">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain"
        />
      </div>

      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-green-600 font-bold mt-1">{price}</p>

      <button className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        Add to Cart
      </button>
    </div>
  );
}
