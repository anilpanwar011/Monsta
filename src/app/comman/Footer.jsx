"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

//  Social Icons (SVGs)
import Facebook from '../../../public/image/facebook-svgrepo-com.svg'
import Twitter from '../../../public/image/facebook-svgrepo-com.svg'
import Instagram from '../../../public/image/facebook-svgrepo-com.svg'
import Linkedin from '../../../public/image/facebook-svgrepo-com.svg'
import Youtube from '../../../public/image/facebook-svgrepo-com.svg'

//  Products
import HrithvikStool from '../../../public/image/imgi_18_1617989.jpg'
import CarolineStudy from '../../../public/image/imgi_14_1617981.jpg'

//  Payment Logos
import Visa from '../../../public/image/imgi_30_papyel2.png'


export default function Footer() {
  const socialIcons = [Facebook, Twitter, Instagram, Linkedin, Youtube]
  const payments = [Visa]

  return (
    <footer className="bg-white text-gray-700 text-sm pt-10 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10">
        
        {/* Contact Us */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Contact Us</h2>
          <p className="mb-1">Address: Claritas est etiam processus dynamicus</p>
          <p className="mb-1">Phone: 98745612330</p>
          <p className="mb-3">Email: furnitureinfo@gmail.com</p>
          <div className="flex space-x-3 mt-3">
            {socialIcons.map((Icon, i) => (
              <a href="#" key={i}></a>
            ))}
          </div>
        </div>

        {/* Information */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Information</h2>
          <ul className="space-y-2">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Contact Us</Link></li>
            <li><Link href="#">Frequently Questions</Link></li>
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h2 className="text-lg font-semibold mb-3">My Account</h2>
          <ul className="space-y-2">
            <li><Link href="#">My Dashboard</Link></li>
            <li><Link href="#">Wishlist</Link></li>
            <li><Link href="#">Cart</Link></li>
            <li><Link href="#">Checkout</Link></li>
          </ul>
        </div>

        {/* Top Rated Products */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Top Rated Products</h2>

          <div className="flex mb-4">
            <Image src={HrithvikStool} alt="Hrithvik Stool" width={60} height={60} className="rounded object-cover" />
            <div className="ml-3">
              <p className="text-xs text-gray-500">Side and End Tables</p>
              <p className="font-medium text-sm">Hrithvik Stool</p>
              <p className="line-through text-xs text-gray-400">Rs. 7,000</p>
              <p className="text-sm font-semibold text-black">Rs. 6,000</p>
            </div>
          </div>

          <div className="flex">
            <Image src={CarolineStudy} alt="Caroline Study Tables" width={60} height={60} className="rounded object-cover" />
            <div className="ml-3">
              <p className="text-xs text-gray-500">Nest Of Tables</p>
              <p className="font-medium text-sm">Caroline Study Tables</p>
              <p className="line-through text-xs text-gray-400">Rs. 3,000</p>
              <p className="text-sm font-semibold text-black">Rs. 2,500</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#ccc] pt-4 pb-4 text-base font-bold">
          <div className="flex  gap-5 sm:justify-center mb-3 sm:mb-0">
            <Link href="#">Home</Link>
            <Link href="#">Online Store</Link>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms Of Use</Link>
          </div>
      </div>

      <div className='border-t border-[#ccc] text-center pt-3'>© 2025 All Rights Reserved By Furniture</div>

         <div className="flex  gap-3 mt-3 sm:justify-center pt-3 ">
            {payments.map((img, i) => (
              <Image key={i} src={img} alt="payment" width={350} height={70} />
            ))}
          </div>

      {/* Scroll to Top Arrow */}
      <div className="text-center pt-5">
        <button className="text-gray-500 hover:text-black transition" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          ↑
        </button>
      </div>
    </footer>
  )
}
