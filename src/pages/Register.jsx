import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaUniversity, FaGraduationCap, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
    course: '',
    role: 'STUDENT'
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    const { confirmPassword, ...registrationData } = formData;
    const result = await register(registrationData);
    setLoading(false);
    
    if (result.success) {
      navigate('/');
    }
  };

  const passwordsMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;

  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4">
      <div className="max-w-md w-full glass-card rounded-3xl p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-3xl mx-auto shadow-lg shadow-purple-500/30">
            🎓
          </div>
          <h2 className="text-3xl font-extrabold mt-4 gradient-text">Join the Community</h2>
          <p className="text-gray-400 mt-2">Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Full Name</label>
            <div className="input-wrapper">
              <FaUser className="input-icon left" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field with-left-icon"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Email Address</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon left" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field with-left-icon"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          {/* University */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">University</label>
            <div className="input-wrapper">
              <FaUniversity className="input-icon left" />
              <input
                type="text"
                name="university"
                value={formData.university}
                onChange={handleChange}
                className="input-field with-left-icon"
                placeholder="Your University"
                required
              />
            </div>
          </div>

          {/* Course */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Course (Optional)</label>
            <div className="input-wrapper">
              <FaGraduationCap className="input-icon left" />
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="input-field with-left-icon"
                placeholder="Computer Science"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">I want to...</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input-field"
            >
              <option value="STUDENT">Offer my skills (Student)</option>
              <option value="CLIENT">Hire students (Client)</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Password</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field with-right-icon"
                placeholder="••••••••"
                minLength="6"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="input-icon right"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Confirm Password</label>
            <div className="input-wrapper">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`input-field with-right-icon ${formData.confirmPassword && !passwordsMatch ? 'border-red-500/50' : ''}`}
                placeholder="••••••••"
                minLength="6"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="input-icon right"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formData.confirmPassword && (
              <p className={`text-sm mt-1 ${passwordsMatch ? 'text-green-400' : 'text-red-400'}`}>
                {passwordsMatch ? '✅ Passwords match' : '❌ Passwords do not match'}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
          >
            {loading ? 'Creating account...' : 'Create Account'}
            <FaArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold hover:underline transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;