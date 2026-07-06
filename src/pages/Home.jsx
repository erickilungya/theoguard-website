import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* StudentMarket */}
        <div className="text-center">
          <h1 className="text-5xl font-bold">
            <span className="text-purple-500">Student</span>Market
          </h1>
        </div>

        {/* Student Marketplace */}
        <div className="text-center mt-1">
          <p className="text-xl text-gray-400">Student Marketplace</p>
        </div>

        {/* Find Student Talent or Get Hired on Campus */}
        <div className="text-center max-w-2xl mx-auto mt-10">
          <h2 className="text-4xl font-bold leading-tight">
            Find Student Talent or <br />
            <span className="text-purple-400">Get Hired on Campus</span>
          </h2>
          <p className="text-gray-400 text-lg mt-4 leading-relaxed">
            Connect with skilled students or find freelance opportunities within your university community
          </p>
          <button className="mt-6 bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition">
            Browse Jobs
          </button>
        </div>

        {/* Stats with bullet points */}
        <div className="max-w-sm mx-auto mt-12 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-purple-400 min-w-[70px]">500+</span>
            <span className="text-gray-300">Active Jobs</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-purple-400 min-w-[70px]">200+</span>
            <span className="text-gray-300">Students</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-purple-400 min-w-[70px]">50+</span>
            <span className="text-gray-300">Universities</span>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12">
          <hr className="border-gray-700" />
        </div>

        {/* Featured Job */}
        <div className="max-w-md mx-auto mt-12">
          <h3 className="text-2xl font-bold mb-4">Featured Job</h3>
          <div>
            <h4 className="text-xl font-bold">React Developer</h4>
            
            <div className="mt-4">
              <p className="text-gray-400 text-sm font-medium">Budget</p>
              <p className="text-xl font-bold">$500</p>
            </div>
            
            <div className="mt-3">
              <p className="text-gray-400 text-sm font-medium">Category</p>
              <p className="text-xl font-bold">Development</p>
            </div>
            
            <div className="mt-4 flex items-center gap-2">
              <span className="text-purple-300">•</span>
              <span className="bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full">
                New Opportunity
              </span>
            </div>
            
            <div className="mt-2 flex items-center gap-2">
              <span className="text-purple-300">•</span>
              <p className="text-sm text-purple-300">5+ students already applied</p>
            </div>
            
            <button className="w-full mt-4 bg-purple-600/50 hover:bg-purple-600 py-2.5 rounded-lg transition font-semibold">
              View Details
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12">
          <hr className="border-gray-700" />
        </div>

        {/* Categories */}
        <div className="mt-12 pb-8">
          <h3 className="text-2xl font-bold mb-4">Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">💻</div>
              <p className="text-sm text-gray-300">Web Development</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">📱</div>
              <p className="text-sm text-gray-300">Mobile Apps</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">🎨</div>
              <p className="text-sm text-gray-300">UI/UX Design</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">✍️</div>
              <p className="text-sm text-gray-300">Content Writing</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">📈</div>
              <p className="text-sm text-gray-300">Digital Marketing</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center hover:bg-gray-700 transition cursor-pointer">
              <div className="text-3xl mb-1">📊</div>
              <p className="text-sm text-gray-300">Data Science</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;