"use client";

import { useEffect, useState, useRef } from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";



function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  return (
    <div
      className="border-b border-gray-300 py-4 cursor-pointer transition-all duration-300 hover:bg-gray-100 rounded-md mb-2"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold pl-8">{question}</h3>
        <span className="text-2xl transition-transform duration-300 pr-8">
          {isOpen ? "-" : "+"}
        </span>
      </div>
      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className="overflow-hidden transition-max-height duration-500 ease-in-out"
      >
        <p className="mt-2 text-gray-600 text-left pl-8">{answer}</p>
      </div>
    </div>
  );
}



export default function Home() {
  const sections = ["hero", "product", "recipes", "faq"];
  const [active, setActive] = useState("hero");
  const [hovered, setHovered] = useState<string | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<{ name: string; price: string; img: string } | null>(null);

  const openPopup = (name: string, price: string, img: string) => {
    setSelectedItem({ name, price, img });
    setIsOpen(true);
  };
  
  
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);
  

  return (
    <div className="min-h-screen bg-white text-black relative">
      {/* Navbar */}
      <Navbar />

      {/* Right-side bullets */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
        {sections.map((id) => (
          <button
            key={id}
            onClick={() =>
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
            }
            className={`w-3 h-3 rounded-full transition-all ${
              active === id ? "bg-black scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section
        id="hero"
        className="flex flex-row items-center justify-center lg:gap-30 md:gap-20 sm:gap-15 min-h-screen"
      >
        <div className="flex flex-col items-left justify-center text-left h-screen px-6">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6">
            White <span className="text-gray-400">Sauce</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
            Fall in love with every spoonful of our creamy white sauce! Smooth,
            rich, and made to delight your taste buds, it is the perfect touch
            to make any meal irresistible. Whether you are dipping, drizzling,
            or cooking, this sauce turns everyday food into something
            unforgettable.
          </p>
          <button className="px-6 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition">
            Explore Products
          </button>
        </div>

        <div>
          <img
            src="/sauce_cream.png"
            alt="White Sauce"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>


      {/* Product Section */}
      <section
        className="relative flex flex-col items-center justify-between min-h-screen"
      >
        <p id="product" className="text-white top-0 mb-20"></p>

        <div className="relative flex flex-row gap-10 items-end z-10 lg:pb-20 md:pb-10 sm:pb-10">
          {/* Product 1  */}
          <div className="relative group">

            <img
              src="/sauce1.png"
              alt="The White Sauce"
              className="w-30 sm:w-39 md:w-47 lg:w-55 transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Product food */}
          <div className="relative group w-item">
        {/* Pasta Image */}
        <img
          src="/pasta.png"
          alt="Pasta Special"
          className="w-44 sm:w-56 md:w-64 lg:w-82 transition-opacity duration-1500 ease-in-out group-hover:opacity-50"
        />

        {/* Chicken Image */}
        <img
          src="/chicken.png"
          alt="Chicken Special"
          className="absolute top-0 left-0 w-44 sm:w-56 md:w-64 lg:w-82 opacity-0 transition-opacity duration-1500 ease-in-out group-hover:opacity-100"
        />

      </div>



          {/* Product 2  */}
          <div
            className="relative group">

            <img
              src="/sauce2.png"
              alt="MISSISSIPPI White Sauce"
              className="w-28 sm:w-36 md:w-44 lg:w-52 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        {/* product info */}
          <div className="absolute bottom-100 left-0 w-[48vw] h-40 bg-gray-200 flex flex-row items-center justify-center rounded-tr-2xl shadow-xl transition-all duration-300">
            <div className="w-screen">
              <h3 className="lg:text-xl md:text-lg sm:text-md text-sm font-semibold text-left px-10">The White Sauce</h3>
            <p className="text-gray-600 text-sm mt-2 text-left px-10">
              Our creamy classic sauce, smooth and versatile.
            </p>
            <p className="text-gray-600 text-sm mt-2 text-left px-10">
              Mayonnaise, Vinegar, Special Spice Blend mild
            </p>
            </div>
            
            <div className=" flex flex-row lg:flex-col md:flex-col sm:flex-col pr-10">
              <p className="text-right lg:rotate-0 md:rotate-0 sm:rotate-90 rotate-90 text-3xl font-bold">$20.99</p>
              <button
                onClick={() => openPopup("The White Sauce", "$20.99", "/sauce1.png")}
                className="group relative z-11 mt-2 lg:rotate-0 md:rotate-0 sm:rotate-90 rotate-90 px-4 py-1 bg-black text-white rounded-sm text-sm font-medium w-30 overflow-hidden"
              >
                {/* Default text */}
                <span className="block group-hover:hidden">I need this</span>
                {/* Hover text */}
                <span className="hidden group-hover:block">Buy Now</span>
              </button>

            </div>
          </div>

          <div className="absolute bottom-100 right-0 w-[48vw] h-40 bg-gray-200 flex flex-row items-center justify-center rounded-tl-2xl shadow-xl transition-all duration-700">

            <div className="flex flex-row lg:flex-col md:flex-col sm:flex-col pl-10">
              <p className="text-right lg:rotate-0 md:rotate-0 sm:rotate-90 rotate-90 text-3xl font-bold">$35.99</p>
              <button
                onClick={() => openPopup("MISSISSIPPI White Sauce", "$35.99", "/sauce2.png")}
                className="group relative z-11 mt-2 lg:rotate-0 md:rotate-0 sm:rotate-90 rotate-90 px-4 py-1 bg-black text-white rounded-sm text-sm font-medium w-30 overflow-hidden"
              >
                {/* Default text */}
                <span className="block group-hover:hidden">I need this</span>
                {/* Hover text */}
                <span className="hidden group-hover:block">Buy Now</span>
              </button>
                
            </div>


            <div className="w-screen">
              <h3 className="pr-20 lg:text-xl md:text-lg sm:text-md text-sm font-semibold text-right ">MISSISSIPPI White Sauce</h3>
            <p className="pr-20 text-gray-600 text-sm mt-2 text-right px-10">
              Infused with herbs, perfect for pasta & veggies.
            </p>
            <p className="pr-20 text-gray-600 text-sm mt-2 text-right px-10">
              Mayonnaise, Vinegar, Special Blend spicy
            </p>
            </div>
            {/* Popup Modal */}
            {isOpen && selectedItem && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
                  {/* Simple Background Overlay */}
                  <div
                    onClick={() => setIsOpen(false)}
                    className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-md transition-all duration-300"
                  />
                  
                  {/* Clean Modal Container */}
                  <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
                    
                    {/* Simple Close Button */}
                    <button
                      onClick={() => setIsOpen(false)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-light z-10">×</button>

                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      
                      {/* Product Image Section - Clean and Simple */}
                      <div className="bg-gray-50 flex items-center justify-center">
                        <div className="text-center max-w-sm">
                          <img
                            src={selectedItem.img}
                            alt={selectedItem.name}
                            className="lg:w-94 md:w-74 w-64 lg:h-94 md:h-74 h-64 object-contain mx-auto lg:mb-6 md:mb-5 sm:mb-4 mb-0 transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      </div>

                      {/* Product Details and Checkout - Minimal Design */}
                      <div className="p-8 lg:p-12">
                        
                        {/* Product Info */}
                        <div className="mb-8">
                          <h2 className="text-2xl font-normal text-gray-900 mb-2">
                            {selectedItem.name}
                          </h2>
                          
                          {/* Price */}
                          <div className="flex items-center gap-4 mb-4">
                            <span className="text-3xl font-normal text-black">
                              {selectedItem.price}
                            </span>
                            <span className="text-sm text-green-600 font-medium">
                              • Free Shipping
                            </span>
                          </div>

                          {/* Discount Code */}
                          <div className="text-sm text-gray-600 mb-4">
                            10% OFF this item use code: SAUCE25
                          </div>

                          {/* Star Rating */}
                          <div className="flex items-center gap-2 mb-6">
                            <div className="flex text-black">
                              ★ ★ ★ ★ ★
                            </div>
                            <span className="text-sm text-gray-600">100% RECOMMENDED</span>
                          </div>
                        </div>

                        {/* Customer Details Form */}
                        <div className="space-y-6">

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Quantity</label>
                            <select className="border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:border-black min-w-20">
                              <option>01</option>
                              <option>02</option>
                              <option>03</option>
                              <option>04</option>
                              <option>05</option>
                            </select>
                          </div>

                        </div>

                        {/* Order Summary - Clean Layout */}
                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-700">Subtotal</span>
                              <span className="text-black">{selectedItem.price}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-700">Shipping</span>
                              <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-gray-100">
                              <span className="font-medium text-gray-900">Total</span>
                              <span className="font-medium text-green-600">{selectedItem.price}</span>
                            </div>
                          </div>
                        </div>

                        {/* Purchase Button - Clean Black Design */}
                        <button
                          type="submit"
                          className="w-full bg-black text-white py-3 rounded font-medium hover:bg-gray-900 transition-colors mt-6"
                        >
                          GET NOW
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}


          </div>

        <img
          src="/floor.png"
          alt="Floor"
          className="absolute bottom-0 left-0 w-full h-auto object-cover"
        />
      </section>


      {/* Recipes */}
      <section
        id="recipes"
        className="flex flex-col items-center justify-center text-center py-20 px-6 min-h-screen bg-[url('/wood_bg.jpg')] bg-cover bg-center bg-no-repeat"
      >
        <h2 className="text-4xl font-bold mb-6">Delicious Recipes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <img
              src="/food1.png"
              alt="White Sauce"
              className="w-full h-auto object-cover transition-transform duration-1200 hover:rotate-45"
            />
            <h3 className="text-2xl font-semibold mt-4 mb-2">Creamy Pasta</h3>
            <p className="text-gray-600">
              A delightful pasta dish tossed in our rich white sauce, garnished
              with fresh herbs.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <img
              src="/food3.png"
              alt="White Sauce"
              className="w-full h-auto object-cover transition-transform duration-1200 hover:rotate-45"
            />
            <h3 className="text-2xl font-semibold mt-4 mb-2">
              Chicken Alfredo
            </h3>
            <p className="text-gray-600">
              Succulent chicken breasts smothered in creamy white sauce, served
              over fettuccine.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <img
              src="/food2.png"
              alt="White Sauce"
              className="w-full h-auto object-cover transition-transform duration-1200 hover:rotate-45"
            />
            <h3 className="text-2xl font-semibold mt-4 mb-2">
              Vegetable Gratin
            </h3>
            <p className="text-gray-600">
              A medley of roasted vegetables baked in a luscious white sauce,
              topped with melted cheese.
            </p>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section
          id="faq"
          className="flex flex-col items-center text-center py-20 px-10 min-h-screen"
        >
          <h2 className="text-4xl font-bold mb-12">Frequently Asked Questions</h2>
          <div className="w-full max-w-4xl">
            {[
              {
                question: "What is the difference between The White Sauce and MISSISSIPPI White Sauce?",
                answer:
                  "The White Sauce is smooth and mild, perfect for pasta and dips, while MISSISSIPPI White Sauce is spicier, ideal for adding a bold kick to meats and veggies.",
              },
              {
                question: "Are your sauces gluten-free?",
                answer:
                  "Yes! Both sauces are made with gluten-free ingredients and are safe for gluten-sensitive diets.",
              },
              {
                question: "How should I store the sauce?",
                answer:
                  "Store in a cool, dry place before opening. Refrigerate after opening and consume within 2-3 weeks for best freshness.",
              },
              {
                question: "Can kids eat the MISSISSIPPI White Sauce?",
                answer:
                  "We recommend using it sparingly for kids, as it has a spicier flavor. The White Sauce is milder and more suitable for children.",
              },
              {
                question: "Do you offer shipping?",
                answer:
                  "Yes, we ship our sauces nationwide. Shipping options and delivery times will be displayed at checkout.",
              },
            ].map((item, index) => (
              <FAQItem key={index} question={item.question} answer={item.answer} />
            ))}
          </div>
      </section>



      {/* Footer */}
      <footer
        id="footer"
        className="bg-white border-t border-gray-800 text-gray-400 text-center h-item flex items-center justify-center">
        <Footer/>
      </footer>
    </div>
  );
}
