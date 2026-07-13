import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                SS
              </div>
              <h3 className="text-xl font-bold">
                <span className="text-purple-500">Skill</span>Seek
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connect with skilled students or find freelance opportunities within your university community.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-purple-400 transition text-sm">Home</Link></li>
              <li><Link to="/jobs" className="text-gray-400 hover:text-purple-400 transition text-sm">Browse Jobs</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-purple-400 transition text-sm">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">For Students</h4>
            <ul className="space-y-2">
              <li><Link to="/register" className="text-gray-400 hover:text-purple-400 transition text-sm">Create Account</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-purple-400 transition text-sm">Sign In</Link></li>
              <li><Link to="/jobs" className="text-gray-400 hover:text-purple-400 transition text-sm">Find Jobs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Email: support@skillseek.com</li>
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

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © 2024 <span className="text-purple-400">Skill</span>Seek. All rights reserved.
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