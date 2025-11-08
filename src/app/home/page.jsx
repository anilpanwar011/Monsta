"use client"; 
import React, { useState } from "react";
import Image from "next/image";


import img1 from "../../public/image/imgi_3.jpg";
import chair1 from "../../public/image/imgi_5.webp";
import chair2 from "../../public/image/abc.webp";
import chair3 from "../../public/image/imgi_5.webp";
import img2 from "../../public/image/imgi_37.jpg";

import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { FaHeart } from "react-icons/fa";
import { FaShippingFast, FaRedo, FaClock } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Link from "next/link";

//  Bestselling Products 
const productsss = [
  {
    title: "Godfrey Coffee Table Set",
    subtitle: "Coffee Table Sets",
    oldPrice: "7,000",
    newPrice: "2,200",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
  },
  {
    title: "Evan Coffee Table",
    subtitle: "Coffee Tables",
    oldPrice: "2,600",
    newPrice: "2,300",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
  },
  {
    title: "Hardwell Temple Prayer Unit",
    subtitle: "Prayer Units",
    oldPrice: "10,000",
    newPrice: "9,400",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
  },
  {
    title: "Dorian Shoe Rack",
    subtitle: "Display Unit",
    oldPrice: "7,500",
    newPrice: "2,800",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828789760Rex%20Console%20Table__.jpg",
  },
  {
    title: "Gloria Shoe Racks",
    subtitle: "Shoe Racks",
    oldPrice: "7,400",
    newPrice: "2,900",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
  },
];

// Free Shipping
const services = [
    {
      icon: <FaShippingFast size={28} />,
      title: "Free Shipping",
      desc: "Free shipping on all order",
    },
    {
      icon: <FaRedo size={28} />,
      title: "Money Return",
      desc: "Back guarantee under 7 days",
    },
    {
      icon: <FaClock size={28} />,
      title: "Online Support",
      desc: "Support online 24 hours a day",
    },
];

const testimonials = [
  {
    name: "Kathy Young",
    position: "CEO of SunPark",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/3023f95a-ce85-434c-b9c5-2b0943b865e2-1670161621.jpg",
    stars: 5,
    message:
      "These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Highly recommend.",
  },
  // add more if needed
];

export default function Banner() {

  const [tab, setTab] = useState("featured");

  // Chair Cards Data
  const cards = [
    {
      title: "Design Creative",
      subtitle: "Chair Collection",
      image: chair1,
    },
    {
      title: "Bestselling Products",
      subtitle: "Chair Collection",
      image: chair2,
    },
    {
      title: "Onsale Products",
      subtitle: "Chair Collection",
      image: chair3,
    },
  ];
// Products Data
  const products = {
    featured: ["Nest Of Tables", "Coffee Tables"],
    new: ["Shoe Racks", "Bookshelves"],
    sale: ["TV Unit", "Sofa Set"],
  };
 
// Products List
  const productss = [
  {
    name: "Rex Console Table",
    category: "Console Table",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
    oldPrice: 7000,
    newPrice: 2200,
  },
  {
    name: "Hardwell Temple Prayer Unit",
    category: "Prayer Units",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829892944Evan%20Coffee%20Table__.jpg",
    oldPrice: 10000,
    newPrice: 9400,
  },
  {
    name: "Isaac Chest Of Drawer",
    category: "Chest Of Drawers",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620666061907Gloria%20Shoe%20Racks_.jpg",
    oldPrice: 32000,
    newPrice: 25000,
  },
  {
    name: "Leo TV Cabinets",
    category: "TV Units",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    oldPrice: 26000,
    newPrice: 21000,
  },
   {
    name: "Leo TV Cabinets",
    category: "TV Units",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    oldPrice: 26000,
    newPrice: 21000,
  },
   {
    name: "Leo TV Cabinets",
    category: "TV Units",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615225341228Ganthur%20Sheesham%20Wood%20Sofa%20Set___.jpg",
    oldPrice: 26000,
    newPrice: 21000,
  },

   {
    name: "Leo TV Cabinets",
    category: "TV Units",
    image: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617816851291Calina%20Swing%20Jhula__.jpg",
    oldPrice: 26000,
    newPrice: 21000,
  },
  
];
// Bestselling Products Data
const [sliderRef] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: {
      perView: 1,
      spacing: 15,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2, spacing: 15 },
      },
      "(min-width: 768px)": {
        slides: { perView: 3, spacing: 20 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 4, spacing: 25 },
      },
      "(min-width: 1280px)": {
        slides: { perView: 5, spacing: 25 },
      },
    },
  });

   const [sliderReff] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: { perView: 1, spacing: 10 },
    autoplay: true,
  });

  return (
    <>
     

      {/* Banner start */}
      <div>
        <Image src={img1} alt="Banner" className="w-full" />
      </div>
        {/* Banner end  */}

      {/* Chair Cards start */}
      <Link href="/top-rated">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-9 py-10">
          {cards.map((item, index) => (
            <div
              key={index}
              className="relative h-[260px]  overflow-hidden group shadow-md"
            >
              <Image
                src={item.image}
                alt={item.subtitle}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-5 left-5 z-10 text-white drop-shadow-lg">
                <p className="text-sm md:text-base font-medium">{item.title}</p>
                <h2 className="text-lg md:text-xl font-bold">{item.subtitle}</h2>
              </div>
              <div className="absolute inset-0 bg-black/20 z-[5]" />
            </div>
          ))}
        </div>
      </Link>
      {/* Chair Cards end  */}

      {/* Tabbing */}
      <div className="px-6 py-10 ">
        <div className="flex gap-4 mb-6 justify-center">
          <button
            onClick={() => setTab("featured")}
            className={`px-4 py-2 border ${
              tab === "featured" ? "hover:text-[#c19c6c] font-bold" : "border-[#c19c6c]"
            }`}
          >
            Featured
          </button>
          <button
            onClick={() => setTab("new")}
            className={`px-4 py-2 border ${
              tab === "new" ? "hover:text-[#c19c6c] font-bold" : "border-gray-300"
            }`}
          >
            New Arrivals
          </button>
          <button
            onClick={() => setTab("sale")}
            className={`px-4 py-2 border ${
              tab === "sale" ? "hover:text-[#c19c6c] font-bold" : "border-gray-300"
            }`}
          >
            Onsale
          </button>
        </div>
      </div>
      {/* Tabbing end  */}

  <Link href={"/product-details/caroline-study-tables"}> 
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 sm:px-6 py-10">
       {productss.map((item, index) => (
    <div
      key={index}
      className="border border-[#ccc]  overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 "
    >
      {/*  Image */}
      <div className="w-full h-[200px] relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/*  Content */}
      <div className="p-4">
        <p className="text-sm text-gray-400">{item.category}</p>
        <h3 className="font-semibold text-base sm:text-lg text-gray-800">
          {item.name}
        </h3>

        {/*  Price */}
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
  </Link>
  
  
 <div>
    <Image src={img2} alt="Banner" className="w-full " />
  </div>
  
  {/* Bestselling Products start */}
  <div className="px-4 sm:px-6 md:px-10 py-8">
      <h2 className="text-2xl font-semibold mb-6">Bestselling Products</h2>
      <div ref={sliderRef} className="keen-slider">
        {productsss.map((item, idx) => (
          <div key={idx} className="keen-slider__slide bg-white border border-[#ccc] shadow hover:shadow-lg transition">
            <div className="w-full h-[150px] relative rounded-t-xl overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                priority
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
                <button className=" bg-[#A17B50] px-4 py-1 text-sm rounded hover:text-[#c19c6c] hover:bg-[#a17b50] transition">
                  Add To Cart
                </button>
                <FaHeart className="text-gray-400 hover:text-[#c19c6c] cursor-pointer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
{/* Bestselling Products end */}

{/* Free Shipping */}
 <section className="bg-[#F8F9F9] py-10 px-4 sm:px-8 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
        {services.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-gray-300 text-black">
              {item.icon}
            </div>
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
    {/* Free Shipping end*/}

{/* What Our Customers Say */}
     <section className="bg-white py-12 px-4 sm:px-8 md:px-20">
      <h2 className="text-2xl font-semibold text-center mb-6">
        What Our Customers Say ?
      </h2>
      <div ref={sliderReff} className="keen-slider max-w-3xl mx-auto text-center">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="keen-slider__slide flex flex-col items-center gap-4"
          >
            <p className="text-gray-700 text-lg max-w-2xl">{item.message}</p>
            <img
              src={item.image}
              alt={item.name}
              width={80}
              height={80}
              className="rounded-full"
            />
            <h4 className="font-semibold">{item.name}</h4>
            <p className="text-sm text-gray-500">{item.position}</p>
            <div className="flex justify-center text-yellow-500">
              {Array(item.stars)
                .fill()
                .map((_, i) => (
                  <FaStar key={i} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>

     <section className="bg-[#F8F9F9] py-12 px-4 sm:px-8 md:px-20 text-center">
      <h2 className="text-2xl font-bold mb-2">Our Newsletter</h2>
      <p className="text-gray-600 mb-6">
        Get E-mail updates about our latest shop and special offers.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Subscribed! ✅");
        }}
        className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3"
      >
        <input
          type="email"
          required
          placeholder="Email address..."
          className="w-full sm:flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brown-500"
        />
        <button
          type="submit"
          className="bg-[#875444] text-white px-6 py-2 rounded hover:bg-[#6f3e30] transition"
        >
          Subscribe
        </button>
      </form>
    </section>
  
    </>
  );
}
