import { BsChatQuote } from "react-icons/bs";
import testimonialsData from "../utils/testimonialsData.js";
import { IoArrowBack } from "react-icons/io5";
import { IoMdArrowForward } from "react-icons/io";
import { useState } from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";

const Testemonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(1);

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNext();
    }, 2000);

    return () => clearInterval(intervalId);
  }, [currentIndex]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setItemsToShow(3);
      } else {
        setItemsToShow(1);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    setCurrentIndex(
      (previous) => (previous + itemsToShow) % testimonialsData.length
    );
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (previous) =>
        (previous - itemsToShow + testimonialsData.length) %
        testimonialsData.length
    );
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="pt-24 pb-12 bg-white" id="testimonials">
      <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8 relative">
        {/* headline and description */}
        <div className="flex flex-col xmd:flex-row gap-5 mb-12">
          <div className="bg-primary text-black py-2 px-8 rounded-md">
            <h2 className="text-2xl font-bold">Testimonials</h2>
          </div>
          <div className="xmd:w-1/2">
            <p>
              Hear from Our Satisfied Clients: Read Our Testimonials to Learn
              More about Our Digital Marketing Services
            </p>
          </div>
        </div>

        {/* testimonials slider */}
        <div className="relative mb-12">
          <div className="flex flex-col md:flex-row max-w-7xl m-auto gap-3 overflow-hidden">
            {testimonialsData
              .slice(currentIndex, currentIndex + itemsToShow)
              .map((testimonial, index) => {
                return (
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    key={index}
                    className="w-full relative py-5 md:max-w-md px-2"
                  >
                    <div className="absolute top-0 left-0 z-5">
                      <BsChatQuote className="size-8" />
                    </div>

                    <div className="h-48 bg-white hover:bg-primary rounded-2xl border hover:border-primary shadow-lg p-6 cursor-pointer transition-all duration-300">
                      <p className="text-lg font-medium mb-4">
                        {testimonial.text}
                      </p>
                      <p className="text-sm font-semibold text-gray-700">
                        {testimonial.author}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
          </div>

          {/* dot navigation */}
          <div className="absolute mt-5 left-1/2 transform -translate-x-1/2 flex items-center space-x-5 z-50">
            <button onClick={handlePrevious} className="text-black">
              <IoArrowBack />
            </button>

            {/* dots */}
            <div className="flex space-x-2">
              {testimonialsData.map((_, index) => {
                return (
                  <button
                    onClick={() => handleDotClick(index)}
                    key={index}
                    className={`size-3 rounded-full ${
                      index >= currentIndex &&
                      index <= currentIndex + itemsToShow
                        ? "bg-primary"
                        : "bg-gray-500"
                    }`}
                  ></button>
                );
              })}
            </div>

            <button onClick={handleNext} className="text-black">
              <IoMdArrowForward />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testemonials;
