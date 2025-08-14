"use client"
import { useState } from 'react';

const MenuIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const MountainIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
  </svg>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#Home", label: "Home" },
    { href: "#AboutUs", label: "About Us" },
    { href: "#Services", label: "Services" },
    { href: "#Car", label: "Car" },
    { href: "#booking", label: "Booking" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/60 backdrop-blur-md  border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center gap-2">
              <MountainIcon className="h-6 w-6 text-[#FF8A00] dark:text-white" />
              <span className="text-3xl font-extrabold text-[#FF8A00] dark:text-white uppercase italic">
                Cargus
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-md font-medium text-white dark:text-gray-300 hover:text-[#FF3600] dark:hover:text-white transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <a href="#"
              className="hidden sm:inline-flex items-center justify-center text-md font-medium h-10 px-4 py-2 bg-[#FF3600] dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-300">
              Contact Us
            </a>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 dark:text-gray-300 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-400 transition-colors duration-300"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden  border-gray-200 dark:border-gray-700 bg-black/80 backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700 transition-colors duration-300">
                {link.label}
              </a>
            ))}
            <a href="#"
              className="w-full mt-2 text-center block rounded-md text-sm font-medium h-10 px-4 py-2 bg-[#FF3600] text-white hover:bg-[#e03000] transition-colors duration-300">
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
