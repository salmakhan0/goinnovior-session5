
// @ts-nocheck
import { Star } from "lucide-react";

interface Product {
  name: string;
  image: string;
  price: string;
}

const products: Product[] = [
  {
    name: "Car Engine Plug",
    image: "pic/pro1.png",
    price: "$20.00",
  },
  {
    name: "Car Air Filter",
    image: "pic/pro2.png",
    price: "$20.00",
  },
  {
    name: "Cools Led Light",
    image: "pic/pro3.png",
    price: "$20.00",
  },
  {
    name: "Cools Led Light",
    image: "pic/pro4.png",
    price: "$20.00",
  },
  {
    name: "Cools Led Light",
    image: "pic/pro5.png",
    price: "$20.00",
  },
  {
    name: "Cools Led Light",
    image: "pic/pro6.png",
    price: "$20.00",
  },
];

const Product = () => {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-orange-500">
            Popular Products
          </p>

          <h2 className="mb-4 text-3xl font-bold text-gray-800 sm:text-4xl lg:text-5xl">
            Browse Our Products
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            The majority have suffered alteration in some form by injected
            humour, or randomised words which don't look even slightly
            believable.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#F3F3F3] p-6 transition duration-300 hover:shadow-lg"
            >
              {/* Product Image */}
              <div className="mb-6 flex h-56 items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Stars */}
              <div className="mb-2 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-orange-400 text-orange-400"
                  />
                ))}
              </div>

              {/* Product Name */}
              <h3 className="mb-2 text-center text-xl font-semibold text-gray-700">
                {product.name}
              </h3>

              {/* Price */}
              <p className="text-center text-lg font-semibold text-orange-500">
                {product.price}
              </p>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10 text-center">
          <button className="rounded-md border border-orange-500 px-8 py-3 text-sm font-medium text-orange-500 transition hover:bg-orange-500 hover:text-white">
            More Products
          </button>
        </div>

      </div>
    </section>
  );
};

export default Product;