"use client";
import React from "react";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { FaHeart } from "react-icons/fa";

const productsss = [
  {
    title: "Godfrey Coffee Table Set",
    subtitle: "Coffee Table Sets",
    oldPrice: "7,000",
    newPrice: "2,200",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
  },
  {
    title: "Evan Coffee Table",
    subtitle: "Coffee Tables",
    oldPrice: "2,600",
    newPrice: "2,300",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
  },
  {
    title: "Hardwell Temple Prayer Unit",
    subtitle: "Prayer Units",
    oldPrice: "10,000",
    newPrice: "9,400",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
  },
  {
    title: "Dorian Shoe Rack",
    subtitle: "Display Unit",
    oldPrice: "7,500",
    newPrice: "2,800",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828789760Rex%20Console%20Table__.jpg",
  },
  {
    title: "Gloria Shoe Racks",
    subtitle: "Shoe Racks",
    oldPrice: "7,400",
    newPrice: "2,900",
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
  },
];

export default function ProductPage() {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 1,
      spacing: 10,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2, spacing: 10 },
      },
      "(min-width: 768px)": {
        slides: { perView: 3, spacing: 15 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 4, spacing: 15 },
      },
      "(min-width: 1280px)": {
        slides: { perView: 5, spacing: 20 }, // ⭐ 5 items per row
      },
    },
  });

  return (
    <>
      {/* Header */}
       
      <div className="px-4 py-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Caroline Study Tables
        </h1>
        <p className="text-sm text-gray-600">
          <span className="hover:underline cursor-pointer text-gray-700">Home</span>
          <span className="mx-2">{">"}</span>
          <span className="hover:underline cursor-pointer text-gray-700">Nest Of Tables</span>
          <span className="mx-2">{">"}</span>
          <span className="text-[#a1775c]">Caroline Study Tables</span>
        </p>
      </div>

      {/* Product Section */}
      <div className="px-4 py-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Side Image */}
          <div>
            <div className="overflow-hidden mb-4">
              <img
                src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg"
                alt="Caroline Study Tables"
                className="w-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2">
              {[...Array(4)].map((_, index) => (
                <img
                  key={index}
                  src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg"
                  className="w-[60px] h-[40px] object-cover border rounded cursor-pointer"
                  alt=""
                />
              ))}
            </div>
          </div>

          {/* Right Side Info */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              Caroline Study Tables
            </h2>
            <div className="mb-4">
              <span className="text-gray-400 line-through text-lg mr-2">Rs. 3,000</span>
              <span className="text-[#a1775c] text-xl font-semibold">Rs. 2,500</span>
            </div>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              The Drawer is for your storage needs and camouflages perfectly
              with the table’s carved front. The use of Sheesham ensures its
              longevity.
            </p>
            <button className="bg-[#a1775c] hover:bg-[#8f6548] text-white font-medium px-8 py-2 rounded mb-6">
              Add To Cart
            </button>
            <div className="text-sm text-gray-700 space-y-2">
              <p><strong>Code:</strong> jodST0011</p>
              <p><strong>Dimension:</strong> 72L * 32H * 30W</p>
              <p><strong>Estimate Delivery Days:</strong> 40-45 Days</p>
              <p><strong>Category:</strong> Nest Of Tables</p>
              <p><strong>Color:</strong> Cobalt Blue</p>
              <p><strong>Material:</strong> Sheesham Wood</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="px-4 py-6 md:px-10 bg-white text-[#C09578]">
        <h2 className="text-xl md:text-2xl font-semibold mb-4 border-b border-[#ccc]">
          Description
        </h2>
        <p className="text-gray-600 max-w-4xl">
          The Caroline table is sure to make you travel back in time,
          aesthetics that have a royal and periodic feel will enhance the look
          and feel of any space. The Drawer is for your storage needs and
          camouflages perfectly with the table’s carved front. The use of
          Sheesham ensures its longevity.
        </p>
      </section>

      {/* Bestseller Slider - 5 img */}
      <div className="px-4 sm:px-6 md:px-10 py-8 max-w-screen-xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Bestselling Products</h2>
        <div ref={sliderRef} className="keen-slider">
          {productsss.map((item, idx) => (
            <div
              key={idx}
              className="keen-slider__slide bg-white border border-[#ccc] rounded shadow hover:shadow-lg transition"
            >
              <div className="w-full h-[180px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-500">{item.subtitle}</p>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm">
                  <span className="line-through text-gray-400">Rs. {item.oldPrice}</span>{" "}
                  <span className="text-[#A17B50] font-semibold">Rs. {item.newPrice}</span>
                </p>
                <div className="flex justify-between items-center mt-4">
                  <button className="bg-[#A17B50] text-white px-4 py-1 text-sm rounded hover:text-[#c19c6c] hover:bg-[#8f6a45] transition">
                    Add To Cart
                  </button>
                  <FaHeart className="text-gray-400 hover:text-[#c19c6c] cursor-pointer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
