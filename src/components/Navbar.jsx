import { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const menuItems = [
    { name: "About us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Use Cases", href: "#use-cases" },
    { name: "Team", href: "#team" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("");

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClick = (name) => {
    setActiveItem(name);
  };

  return (
    <nav className="fixed top-0 bg-white shadow-md z-10 w-full">
      <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
        {/* logo */}
        <div>
          <a href="#">
            <img src="./logo.png" alt="Logo" className="h-8" />
          </a>
        </div>

        {/* nav items */}
        <div className="space-x-6 hidden xmd:flex items-center">
          {menuItems.map((item, index) => {
            return (
              <a
                onClick={() => {
                  handleMenuClick(item.name);
                }}
                className={`block text-black px-2 hover:bg-primary hover:underline underline-offset-4 rounded-sm transition-all duration-300 ${
                  activeItem === item.name
                    ? "text-black bg-primary underline underline-offset-4"
                    : ""
                }`}
                href={item.href}
                key={index}
              >
                {item.name}
              </a>
            );
          })}
          <a
            href="#contact"
            className="border px-3 py-2 border-black hover:bg-primary hover:border-primary rounded-md"
          >
            Request a quote
          </a>
        </div>

        {/* mobile menu */}
        <div className="xmd:hidden flex items-center">
          <button
            className="text-gray-700 hover:text-primary focus:outline-none"
            onClick={toggleMenu}
          >
            {isOpen ? (
              <IoMdClose className="size-6" />
            ) : (
              <HiMenuAlt3 className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* mobile menu nav items */}
      {isOpen && (
        <div className="xmd:hidden bg-white shadow-md">
          <div className="px-4 pt-2 pb-3 space-y-2 sm:px-3">
            {menuItems.map((item, index) => {
              return (
                <a
                  onClick={() => {
                    handleMenuClick(item.name);
                  }}
                  className={`block text-black px-2 hover:text-primary hover:underline underline-offset-4 rounded-sm transition-all duration-300 ${
                    activeItem === item.name
                      ? "text-primary  underline underline-offset-4"
                      : ""
                  }`}
                  href={item.href}
                  key={index}
                >
                  {item.name}
                </a>
              );
            })}
            <a
              href="#contact"
              className=" max-w-44 block border px-3 py-2 border-black hover:bg-primary hover:border-primary rounded-md"
            >
              Request a quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
