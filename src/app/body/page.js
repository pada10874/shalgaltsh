"use client";
import { useState, useEffect } from "react";

export default function Body() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  return (
    <div className="bg-gray-100 w-full min-h-screen p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((pro) => (
        <div
          key={pro.id}
          className="bg-white shadow-md rounded-2xl flex flex-col "
        >
          <div className="h-60 flex items-center justify-center bg-gray-50">
            <img
              src={pro.image}
              alt={pro.title}
              className="h-full object-contain"
            />
          </div>

          <div className="p-4 flex flex-col justify-between flex-1">
            <h2 className="text-lg font-semibold text-gray-500 ">
              {pro.title}
            </h2>
            <p className="text-sm text-gray-500 ">{pro.category}</p>

            <div className="flex items-center justify-between mt-3">
              <span className="text-xl font-bold text-green-600">
                ${pro.price}
              </span>
              <button className="bg-red-500  text-white px-3 py-1 rounded-lg text-sm">
                Favorite
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
