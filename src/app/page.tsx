import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const products = [
    {
      name: "Fresh Apples",
      price: "Rs. 250 / kg",
      image: "/apples.jpg",
    },
    {
      name: "Bananas",
      price: "Rs. 180 / dozen",
      image: "/bananas.jpg",
    },
    {
      name: "Milk Pack",
      price: "Rs. 220",
      image: "/milk pack.jpg",
    },
    {
      name: "Tomatoes",
      price: "Rs. 120 / kg",
      image: "/tomatoes.jpg",
    },
  ];

  return (
    <>
      <h2 className="text-3xl font-bold text-center mb-8">
        Fresh Grocery Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <ProductCard
            key={i}
            name={p.name}
            price={p.price}
            image={p.image}
          />
        ))}
      </div>
    </>
  );
}
