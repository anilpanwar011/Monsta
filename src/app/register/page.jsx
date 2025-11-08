"use client";
import React from "react";

export default function MyAccount() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 md:px-16">
      {/* Page Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-semibold text-gray-900 mb-2">My Account</h1>
        <p className="text-sm text-gray-500">
          Home <span className="text-gray-400">{">"}</span> My Account
        </p>
      </div>

      {/* Login and Register Forms */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Login Form */}
        <div className="border border-gray-200 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Login</h2>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email *
              </label>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-1 focus:ring-brown-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Password *
              </label>
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-1 focus:ring-brown-400 focus:outline-none"
              />
            </div>

            <div className="text-right text-sm">
              <a href="#" className="text-brown-500 hover:underline">
                Lost your password?
              </a>
            </div>

            <button
              type="submit"
              className="bg-[#C59A7E] text-white font-semibold py-2 px-8 rounded-full hover:bg-[#b7886b] transition"
            >
              LOGIN
            </button>
          </form>
        </div>

        {/* Register Form */}
        <div className="border border-gray-200 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Register</h2>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email address *
              </label>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-1 focus:ring-brown-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Password *
              </label>
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-1 focus:ring-brown-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-[#C59A7E] text-white font-semibold py-2 px-8 rounded-full hover:bg-[#b7886b] transition"
            >
              REGISTER
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
