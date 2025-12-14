'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://ext.same-assets.com/2195862652/2307605758.jpeg',
      title1: 'WELCOME TO ASCA',
      title2: 'State-of-art facility',
      subtitle: 'Providing Technologically Advanced Bitumen\nBinder Products To Promote Durable Infrastructure'
    }
  ];

  const products = [
    {
      title: 'Bitumen',
      description: 'We source only the highest quality Bitumen to ensure excellent durability under extreme weather and traffic conditions.',
      image: 'https://ext.same-assets.com/2195862652/1641043524.jpeg'
    },
    {
      title: 'PMB',
      description: 'Combined with the application experiences and efforts of the R&D team, the ASCA Group has developed Polymer Modified Bitumen (PMB).',
      image: 'https://ext.same-assets.com/2195862652/521217689.jpeg'
    },
    {
      title: 'Emulsions',
      description: 'ASCA Bitumen Emulsions are approved by the Nigerian Ministry of Works for incorporation into both new roads and roads undergoing.',
      image: 'https://ext.same-assets.com/2195862652/1221494278.jpeg'
    }
  ];

  const news = [
    {
      date: '08 Mar:',
      title: 'International Women Day',
      image: 'https://ext.same-assets.com/2195862652/3164377000.jpeg'
    },
    {
      date: '08 Feb:',
      title: 'Solar Power Project (ASCA – Going Green!!!)',
      image: 'https://ext.same-assets.com/2195862652/2153953648.jpeg'
    },
    {
      date: '29 Jan:',
      title: 'Ringardas Installs another Solar Borehole at Jogana Community in Kano State',
      image: 'https://ext.same-assets.com/2195862652/4218681417.jpeg'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img
                src="https://ext.same-assets.com/2195862652/3295860376.jpeg"
                alt="ASCA Logo"
                className="h-12"
              />
            </div>
            <div className="hidden xl:flex items-center space-x-6 flex-1 justify-end">
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">Home</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">About Us</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">Products and Services</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">CSR</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">News & Events</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">Our Ethics</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">Careers</a>
              <a href="#" className="text-gray-700 hover:text-[#0bb8e0] font-medium text-sm">Contact Us</a>
              <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-gray-300">
                <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="flex xl:hidden items-center space-x-3">
              <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-[#0bb8e0]">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={slides[currentSlide].image}
            alt="Hero"
            className="w-full h-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-[#0bb8e0]">
              {slides[currentSlide].title1}
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-[#0bb8e0]">
              {slides[currentSlide].title2}
            </h2>
            <p className="text-xl md:text-2xl whitespace-pre-line">
              {slides[currentSlide].subtitle}
            </p>
          </div>
        </div>

        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-3"
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-3"
          onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </section>

      {/* About Asca Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0bb8e0] mb-4">About Asca</h2>
              <p className="text-2xl italic text-[#0bb8e0] mb-6">We are Unique and Leading in the Industry.</p>
            </div>
            <div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ringardas Nigeria Limited is a private limited liability company incorporated under the laws of the Federal Republic of Nigeria on 22<sup>nd</sup> November, 2005. Its primary business includes the importation, storage, marketing and distribution of Bitumen, Bituminous products and Automotive Gas Oil (AGO) in Nigeria.
              </p>
              <button className="bg-[#303a4b] text-white px-8 py-3 rounded hover:bg-[#0bb8e0] transition-colors font-medium">
                READ MORE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="grid md:grid-cols-3">
        {products.map((product, index) => (
          <div key={index} className="relative h-[400px] overflow-hidden group cursor-pointer">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300 flex flex-col justify-end p-8">
              <h3 className="text-3xl font-bold text-[#0bb8e0] mb-4">{product.title}</h3>
              <p className="text-white mb-6 leading-relaxed">{product.description}</p>
              <button className="bg-white text-gray-800 px-6 py-2 rounded hover:bg-gray-100 transition-colors self-start">
                Read More...
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Recent News Section */}
      <section className="bg-[#303a4b] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0bb8e0] mb-2">Recent News</h2>
            <div className="w-24 h-1 bg-[#0bb8e0] mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {news.map((item, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover hover:opacity-90 transition-opacity duration-300"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.date} {item.title}
                  </h3>
                  <button className="border-2 border-gray-900 text-gray-900 px-6 py-2 rounded hover:bg-gray-900 hover:text-white transition-colors">
                    READ MORE
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-[#0bb8e0] text-white px-8 py-3 rounded hover:bg-[#0bb8e0]/90 transition-colors font-medium">
              Read More...
            </button>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0bb8e0] mb-6">Our Mission</h2>
              <div className="w-24 h-1 bg-[#0bb8e0] mb-6" />
              <p className="text-gray-600 leading-relaxed">
                Our primary objective at RNL is to grow and maintain our leadership position in the supply of bitumen and bituminous products in Nigeria. The reliable and timely delivery of best-in-class products all over the territory and customised solutions will enable us to reinforce long term partnerships with our customers and road industry actors whilst continuously exceeding their expectations. We strive to permanently carry out our operations according to the highest safety standards and utmost respect for the environment in which we operate in Nigeria. We will achieve this mission by adhering relentlessly to our Core Values: Integrity, Customer satisfaction, Employee engagement, Care and Innovation
              </p>
            </div>
            <div className="relative">
              <div className="border-8 border-[#0bb8e0] rounded-lg overflow-hidden">
                <img
                  src="https://ext.same-assets.com/2195862652/2227509017.jpeg"
                  alt="Safety Standards"
                  className="w-full"
                />
                <div className="bg-[#303a4b] text-white p-8 text-center">
                  <p className="text-sm mb-2">We carry out our operations according to the</p>
                  <p className="text-3xl font-light">highest safety</p>
                  <p className="text-3xl font-light">standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Excellence Banner */}
      <section className="bg-gray-100 py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M10 10h20v30h-20z M40 20h15v40h-15z M70 5h10v50h-10z\' fill=\'%23000\' opacity=\'0.1\'/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat'
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-[#0bb8e0] mb-8">
            With Over a Decade of Operational Excellence
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            The company has put technology to work by creating sustainable solutions for driving the future to greatness via a team of matchless expertise in the entire supply chain from the Depot to the work site.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0bb8e0] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <a href="#" className="hover:underline block mb-1">Website Privacy Notice</a>
              <a href="#" className="hover:underline block mb-1">Cookies Policy</a>
              <p className="text-sm">2022 © Ringardas Nigeria Limited</p>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:opacity-80">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
