import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-purple-500">Student</span>Market
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connect with skilled students or find freelance opportunities within your university community.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - For Students */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Students</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/register" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-gray-400 hover:text-purple-400 transition text-sm">
                  Find Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Email: support@studentmarket.com</li>
              <li className="text-gray-400 text-sm">Follow us on social media</li>
              <li className="flex gap-3 mt-2">
                <span className="text-gray-400 text-xl cursor-pointer hover:text-purple-400 transition">📱</span>
                <span className="text-gray-400 text-xl cursor-pointer hover:text-purple-400 transition">🐦</span>
                <span className="text-gray-400 text-xl cursor-pointer hover:text-purple-400 transition">📷</span>
                <span className="text-gray-400 text-xl cursor-pointer hover:text-purple-400 transition">💼</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © 2024 <span className="text-purple-400">Student</span>Market. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2 md:mt-0">
            Made with ❤️ for students everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;