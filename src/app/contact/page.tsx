"use client";

import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";



export default function ContactPage() {
  return (
    <div className="w-full min-h-screen bg-white pb-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-12 md:pt-20">
        <h1 className="text-center text-3xl md:text-4xl font-bold text-[#282828] mb-12 uppercase tracking-wide">
          Contact Us
        </h1>

        <div className="flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl bg-white min-h-[600px]">
          {/* Left Side - Image & Contact Cards */}
          <div className="relative w-full lg:w-1/2 bg-gray-200 min-h-[400px] lg:min-h-full">
            {/* Background Image Placeholder */}
            <Image
              src="/images/about-app.png" // Using about-app.png as a placeholder for the office meeting image
              alt="Contact Background"
              fill
              className="object-cover opacity-90"
            />
            
            {/* Overlay Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-center gap-6 bg-black/10">
              {/* WhatsApp Card */}
              <div className="bg-white rounded-xl p-6 shadow-lg max-w-md mx-auto w-full">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0 text-white">
                    <MessageCircle size={24} fill="white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#282828] text-lg">WhatsApp Our Sales Team</h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      We will help you find the right products and pricing for your business.
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-200 my-3"></div>
                <button className="w-full text-center font-bold text-[#282828] hover:text-[#25D366] transition-colors">
                  WhatsApp Now!
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-xl p-6 shadow-lg max-w-md mx-auto w-full">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#0154D6] flex items-center justify-center flex-shrink-0 text-white">
                    <Phone size={24} fill="white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#282828] text-lg">Product and Support</h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      If you can't find the answer you're looking for, we're here to lend a hand.
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-200 my-3"></div>
                <button className="w-full text-center font-bold text-[#282828] hover:text-[#0154D6] transition-colors">
                  Call Now!
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="w-full lg:w-1/2 bg-[#E0EEFF] p-8 md:p-12 flex flex-col justify-center">
            <p className="text-[#555] mb-8 leading-relaxed">
              Your message matters. Fill out the form below and we'll be in touch as soon as possible.
            </p>

            <form 
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/thank-you";
              }}
            >
              <div>
                <label htmlFor="fullName" className="block text-sm text-gray-600 mb-1 pl-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  placeholder="Enter your full name..."
                  className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-600 mb-1 pl-1">
                  Work Emails
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email..."
                  className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-600 mb-1 pl-1">
                  How we can help you?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Enter your message..."
                  className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
                ></textarea>
              </div>

              <div className="flex items-center gap-2 pl-1">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="terms" className="text-xs text-gray-500">
                  I have read and agree to the
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0154D6] text-white font-bold py-3 rounded-lg uppercase tracking-wider hover:bg-blue-700 transition-colors shadow-md mt-4"
              >
                submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
