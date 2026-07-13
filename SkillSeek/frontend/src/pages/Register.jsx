import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaUser, FaBuilding, FaGraduationCap } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
    role: 'student', // Default role
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          university: formData.university,
          role: formData.role
        })
      });

      const data = await response.json();

      if (data.success) {
        alert('Registration successful! 🎉 Please login.');
        navigate('/login');
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setError('Network error. Make sure the backend is running.');
      console.error('Registration error:', error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-900">
      <div className="max-w-md w-full bg-gray-800 rounded-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-purple-400">Join SkillSeek</h2>
          <p className="text-gray-400 mt-2">Create your account</p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-gray-300 mb-1">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 outline-none"
              placeholder="John Doe"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-1">Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 outline-none"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Role Selection - TWO PROFILES */}
          <div>
            <label className="block text-gray-300 mb-2">I am a... *</label>
            <div className="grid grid-cols-2 gap-3">
              {/* Student Option */}
              <button
                type="button"
                onClick={() => {
                  setFormData({ ...formData, role: 'student' });
                  setError('');
                }}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.role === 'student'
                    ? 'border-purple-500 bg-purple-500/20'
                    : 'border-gray-600 bg-gray-700/50 hover:border-gray-500'
                }`}
              >
                <div className="flex flex-col items-center">
                  <FaGraduationCap className={`text-3xl mb-1 ${formData.role === 'student' ? 'text-purple-400' : 'text-gray-400'}`} />
                  <span className={`font-semibold ${formData.role === 'student' ? 'text-white' : 'text-gray-400'}`}>Student</span>
                  <span className="text-xs text-gray-500 mt-1">Find jobs & gigs</span>
                </div>
              </button>

              {/* Client Option */}
              <button
                type="button"
                onClick={() => {
                  setFormData({ ...formData, role: 'client' });
                  setError('');
                }}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.role === 'client'
                    ? 'border-pink-500 bg-pink-500/20'
                    : 'border-gray-600 bg-gray-700/50 hover:border-gray-500'
                }`}
              >
                <div className="flex flex-col items-center">
                  <FaBuilding className={`text-3xl mb-1 ${formData.role === 'client' ? 'text-pink-400' : 'text-gray-400'}`} />
                  <span className={`font-semibold ${formData.role === 'client' ? 'text-white' : 'text-gray-400'}`}>Client</span>
                  <span className="text-xs text-gray-500 mt-1">Hire talent</span>
                </div>
              </button>
            </div>
          </div>

          {/* University */}
          <div>
            <label className="block text-gray-300 mb-1">University</label>
            <input
              type="text"
              name="university"
              value={formData.university}
              onChange={handleChange}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 outline-none"
              placeholder="Your University"
            />
          </div>

          {/* Password with Show/Hide */}
          <div>
            <label className="block text-gray-300 mb-1">Password *</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 outline-none pr-12"
                placeholder="Min 6 characters"
                required
                minLength="6"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password with Show/Hide */}
          <div>
            <label className="block text-gray-300 mb-1">Confirm Password *</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 outline-none pr-12"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showConfirmPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
              </button>
            </div>
            {formData.password && formData.confirmPassword && (
              <p className={`text-sm mt-1 ${formData.password === formData.confirmPassword ? 'text-green-400' : 'text-red-400'}`}>
                {formData.password === formData.confirmPassword ? '✅ Passwords match' : '❌ Passwords do not match'}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:opacity-90 py-3 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;