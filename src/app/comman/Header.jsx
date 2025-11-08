"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaSearch, FaHeart, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [hoverMenu, setHoverMenu] = useState(false);

  return (
    <header className=" left-0 w-full z-50 bg-white border-b border-gray-200 font-sans">
      {/* Top Bar */}
      <div className="hidden md:flex bg-[#f9f9f9] px-4 md:px-10 py-2 text-sm justify-between items-center text-gray-700">
        <p>Contact us 24/7 : +91-98745612330 / furnitureinfo@gmail.com</p>
        <Link href="/register" >
          <button className="hover:underline text-gray-800 cursor-pointer">
            Login / Register
          </button>
        </Link>
      </div>

      {/* Main Header */}
      <div className="px-4 md:px-10 py-4 flex justify-between items-center ">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold tracking-wide text-black">
         <Link href="/">
          <img
            src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png"
            alt=""
            width={110}
            height={40}
          />
         </Link>
        </div>

        {/* Search + Icons */}
        <div className="hidden md:flex items-center gap-6 ">
          <div className="relative ">
            <input
              type="text"
              placeholder="Search product..."
              className="border border-gray-300 rounded-full px-4 py-2 text-sm w-64 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c19c6c]"
            />
            <FaSearch className="absolute right-4 top-2.5 text-gray-500 text-sm" />
          </div>
          <FaHeart className="text-gray-700 text-[18px] cursor-pointer hover:text-[#c19c6c]" />
          <div className="relative">
            <FaShoppingCart className="text-gray-700 text-[18px] cursor-pointer hover:text-[#c19c6c]" />
            <span className="absolute -top-2 -right-2 bg-[#c19c6c] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </div>
          <span className="text-gray-700 text-sm font-medium">Rs. 0.00</span>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center justify-center gap-10 px-10 py-3 border-t border-gray-100 text-sm font-semibold text-[#333] uppercase relative">
        <a href="#" className="hover:text-[#c19c6c] transition-colors duration-200">
          Home
        </a>

        {/* Mega Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setHoverMenu(true)}
          onMouseLeave={() => setHoverMenu(false)}
        >
          <a href="#" className="hover:text-[#c19c6c] transition-colors duration-200">
            Living
          </a>
          {/* Mega Menu Panel */}
          {hoverMenu && (
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[900px] bg-white shadow-xl rounded-lg z-50 p-6 grid grid-cols-3 gap-8 border border-gray-100">
              {/* Column 1 */}
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-2">Tables</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="hover:text-[#c19c6c]">Side And End Tables</li>
                  <li className="hover:text-[#c19c6c]">Nest Of Tables</li>
                  <li className="hover:text-[#c19c6c]">Console Table</li>
                  <li className="hover:text-[#c19c6c]">Coffee Table Sets</li>
                  <li className="hover:text-[#c19c6c]">Coffee Tables</li>
                </ul>
              </div>

              {/* Column 2 */}
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-2">Living Storage</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="hover:text-[#c19c6c]">Prayer Units</li>
                  <li className="hover:text-[#c19c6c]">Display Unit</li>
                  <li className="hover:text-[#c19c6c]">Shoe Racks</li>
                  <li className="hover:text-[#c19c6c]">Chest Of Drawers</li>
                  <li className="hover:text-[#c19c6c]">Cabinets And Sideboard</li>
                  <li className="hover:text-[#c19c6c]">Bookshelves</li>
                  <li className="hover:text-[#c19c6c]">TV Units</li>
                </ul>
              </div>

              {/* Column 3 */}
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-2">Mirrors</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="hover:text-[#c19c6c]">Wooden Mirrors</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <a href="#" className="hover:text-[#c19c6c] transition-colors duration-200">
          Sofa
        </a>
        <a href="#" className="hover:text-[#c19c6c] transition-colors duration-200">
          Pages
        </a>
        <a href="#" className="hover:text-[#c19c6c] transition-colors duration-200">
          Contact Us
        </a>
      </nav>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden px-4 pb-4 space-y-4 text-sm font-semibold text-[#333] uppercase bg-white">
          <a href="#" className="block hover:text-[#c19c6c]">Home</a>
          <a href="#" className="block hover:text-[#c19c6c]">Living</a>
          <a href="#" className="block hover:text-[#c19c6c]">Sofa</a>
          <a href="#" className="block hover:text-[#c19c6c]">Pages</a>
          <a href="#" className="block hover:text-[#c19c6c]">Contact Us</a>

          <div className="flex items-center gap-4 pt-3 border-t border-gray-200">
            <FaHeart className="text-gray-700 text-[17px]" />
            <FaShoppingCart className="text-gray-700 text-[17px]" />
            <span className="text-sm text-gray-700 font-medium">Rs. 0.00</span>
          </div>

          {/* Mobile Search */}
          <div className="relative mt-3">
            <input
              type="text"
              placeholder="Search product..."
              className="border border-gray-300 rounded-full px-4 py-2 w-full text-sm placeholder-gray-500"
            />
            <FaSearch className="absolute right-4 top-[10px] text-gray-500 text-sm" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
