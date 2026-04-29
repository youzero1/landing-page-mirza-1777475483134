'use client';

import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">Launchify</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">How it Works</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">Testimonials</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">Pricing</a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors px-4 py-2">
              Sign In
            </button>
            <button className="text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors px-5 py-2 rounded-lg">
              Get Started Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-3">
            <a href="#features" className="block px-2 py-2 text-sm font-medium text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="block px-2 py-2 text-sm font-medium text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>How it Works</a>
            <a href="#testimonials" className="block px-2 py-2 text-sm font-medium text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" className="block px-2 py-2 text-sm font-medium text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>Pricing</a>
            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <button className="text-sm font-medium text-gray-700 py-2">Sign In</button>
              <button className="text-sm font-semibold text-white bg-primary-600 py-2 rounded-lg">Get Started Free</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
