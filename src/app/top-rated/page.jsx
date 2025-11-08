"use client";
import { useState } from "react";
import React from "react";

//  Category data
const categories = {
  Tables: [
    "Side and End Tables",
    "Nest Of Tables",
    "Console Table",
    "Coffee Table Sets",
    "Coffee Tables",
    "Side and End Tables",
    "Nest Of Tables",
    "Console Table",
    "Coffee Table Sets",
    "Coffee Tables",
    "Side and End Tables",
    "Nest Of Tables",
    "Console Table",
    "Coffee Table Sets",
    "Coffee Tables",
  ],
  "Living Storage": ["Prayer Units", "Display Unit", "Shoe Racks"],
};

//  Product data
const products = [
  {
    id: 1,
    title: "Hrithvik Stool",
    category: "Side and End Tables",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
    oldPrice: 7000,
    newPrice: 6000,
  },
  {
    id: 2,
    title: "Caroline Study Tables",
    category: "Nest Of Tables",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
    oldPrice: 7000,
    newPrice: 2500,
  },
  {
    id: 3,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829892944Evan%20Coffee%20Table__.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
  {
    id: 4,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620666061907Gloria%20Shoe%20Racks_.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
  {
    id: 5,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617816851291Calina%20Swing%20Jhula__.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
   {
    id: 5,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
   {
    id: 5,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615225341228Ganthur%20Sheesham%20Wood%20Sofa%20Set___.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
   {
    id: 5,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
   {
    id: 5,
    title: "Rex Console Table",
    category: "Console Table",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1608312103476Dorian%20Shoe%20Rack_.jpg",
    oldPrice: 3000,
    newPrice: 2200,
  },
  
];

export default function TopRatedPage() {
  const [filters, setFilters] = useState([]);

  const toggleFilter = (item) => {
    setFilters((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    );
  };

  const filteredProducts =
    filters.length === 0
      ? products
      : products.filter((p) => filters.includes(p.category));

  return (
    <>
      {/*  Top Banner */}
      <div className="border-b border-[#ccc] min-h-[34vh] flex flex-col items-center justify-center text-center px-4 py-10">
        <h1 className="text-4xl font-semibold text-gray-800 mb-2">Top Rated</h1>
        <p className="text-gray-600 text-sm">
          <span className="text-gray-700 hover:underline cursor-pointer">Home</span>
          <span className="mx-2">{">"}</span>
          <span className="text-[#a1775c]">Top Rated</span>
        </p>
      </div>

      {/*  Main Content */}
      <div className="flex flex-col md:flex-row gap-6 px-4 py-6  min-h-screen">
        {/*  Sidebar */}
        <aside className="w-full md:w-1/4 bg-white rounded-lg p-4 shadow-sm h-[500px] overflow-y-auto custom-scrollbar">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Categories</h2>
          {Object.entries(categories).map(([section, items]) => (
            <div key={section} className="mb-5">
              <h3 className="text-md font-semibold text-gray-700 mb-2">{section}</h3>
              {items.map((item) => (
                <label
                  key={item}
                  className="flex items-center space-x-2 mb-1 text-sm text-gray-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.includes(item)}
                    onChange={() => toggleFilter(item)}
                    className="accent-[#a1775c]"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          ))}
        </aside>

        {/* Product Grid */}
        <section className="w-full md:w-3/4">
          <div className="flex justify-end items-center mb-4 text-sm text-gray-600">
            <span>
              Sort By:
              <select className="ml-2 border border-gray-300 rounded p-1">
                <option>Default</option>
              </select>
            </span>
            <span>
              Showing 1–{filteredProducts.length} of {products.length} results
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((item, index) => (
              <div
                key={index}
                className="border border-[#ccc] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Image */}
                <div className="w-full h-[200px] relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-sm text-gray-400">{item.category}</p>
                  <h3 className="font-semibold text-base sm:text-lg text-gray-800">
                    {item.title}
                  </h3>

                  {/* Price */}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gray-500 line-through text-sm">
                      Rs. {item.oldPrice}
                    </span>
                    <span className="text-[#c19c6c] font-semibold text-base">
                      Rs. {item.newPrice}
                    </span>
                  </div>

                  {/* Add to Cart */}
                  <div className="mt-4 flex items-center justify-between">
                    <button className="flex items-center gap-2 border rounded px-4 py-1 text-sm text-gray-700 hover:text-[#c19c6c] hover:border-[#c19c6c] transition-all">
                      <span>♡</span>
                    </button>

                    <button className="bg-[#c19c6c] hover:bg-[#a17b50] text-white text-sm px-4 py-2 rounded transition-all">
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
 <div className="flex justify-center items-center gap-2 mt-6 text-sm border-b border-[#ccc]">
  {/* Previous Button */}
  <button className="px-4 py-1 border rounded text-gray-700 hover:bg-gray-100">
    &laquo; Previous
  </button>

  {/* Page Numbers */}
  <button className="px-4 py-1 rounded bg-[#a1775c] text-white">
    1
  </button>
  <button className="px-4 py-1 border rounded text-gray-700 hover:bg-gray-100">
    2
  </button>

  {/* Next Button */}
  <button className="px-4 py-1 border rounded text-gray-700 hover:bg-gray-100">
    Next &raquo;
  </button>
</div>
    </>
  );
}
