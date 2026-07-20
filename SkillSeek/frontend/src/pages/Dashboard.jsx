import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  FaBriefcase,
  FaFileAlt,
  FaStar,
  FaClock,
  FaCheckCircle,
  FaHourglassHalf,
  FaArrowRight,
  FaRocket,
  FaSchool,
  FaEnvelope,
  FaUsers,
  FaFire,
  FaMedal
} from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchDashboard();
    setGreeting(getGreeting());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good Morning';
    if (hour < 17) return '☀️ Good Afternoon';
    return '🌙 Good Evening';
  };

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await api.get('/dashboard');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Student Dashboard
  if (user?.role === 'STUDENT') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-8">
        <div className="container-custom max-w-6xl">
          
          {/* Greeting */}
          <motion.div {...fadeIn} className="mb-6">
            <p className="text-purple-300 text-sm font-medium tracking-wider uppercase">Welcome back</p>
            <h1 className="text-4xl font-bold text-white mt-1">
              {greeting}, {user.name.split(' ')[0]}! <span className="text-purple-400">✨</span>
            </h1>
          </motion.div>

          {/* Student ID Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 shadow-2xl shadow-purple-500/30"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/20 rounded-full blur-2xl"></div>
            
            <div className="relative p-8 flex flex-wrap items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-4xl font-bold text-white border-4 border-white/20">
                  {user.name?.charAt(0) || 'S'}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/20">
                    🎓 Student
                  </span>
                  {stats?.rating >= 4.5 && (
                    <span className="px-3 py-1 bg-yellow-500/30 backdrop-blur-sm rounded-full text-xs font-semibold text-yellow-300 border border-yellow-500/30 flex items-center gap-1">
                      <FaFire className="text-yellow-400" /> Top Rated
                    </span>
                  )}
                </div>
                <p className="text-white/80 flex items-center gap-2 text-sm">
                  <FaSchool className="text-purple-300" />
                  {user.university}
                  {user.course && <span className="text-white/50">• {user.course}</span>}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-white font-semibold">{stats?.rating?.toFixed(1) || '0'}</span>
                    <span className="text-white/50 text-xs">({stats?.totalReviews || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white/60">
                    <FaEnvelope className="text-sm" />
                    <span className="text-xs">{user.email}</span>
                  </div>
                </div>
              </div>
              <Link to="/profile" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 border border-white/20">
                ✏️ Edit
              </Link>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: FaFileAlt, label: 'Applications', value: stats?.totalApplications || 0, color: 'from-blue-500 to-cyan-500' },
              { icon: FaHourglassHalf, label: 'Pending', value: stats?.pending || 0, color: 'from-yellow-500 to-orange-500' },
              { icon: FaCheckCircle, label: 'Accepted', value: stats?.accepted || 0, color: 'from-green-500 to-emerald-500' },
              { icon: FaStar, label: 'Rating', value: stats?.rating?.toFixed(1) || '0', color: 'from-purple-500 to-pink-500' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} p-6 text-white shadow-lg`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <stat.icon className="text-3xl mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-80 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: '💼', label: 'Find Jobs', desc: 'Browse opportunities', link: '/jobs' },
              { icon: '📋', label: 'My Applications', desc: 'Track status', link: '/my-applications' },
              { icon: '👤', label: 'My Profile', desc: 'View & edit', link: '/profile' },
              { icon: '💬', label: 'Messages', desc: 'Connect', link: '/chat' },
            ].map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 + 0.3 }}
                whileHover={{ y: -5 }}
              >
                <Link to={action.link} className="block rounded-2xl p-5 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all hover:bg-white/10">
                  <div className="text-3xl mb-2">{action.icon}</div>
                  <p className="text-white font-semibold text-sm">{action.label}</p>
                  <p className="text-white/50 text-xs mt-0.5">{action.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Recent Applications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-3xl p-6 bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FaClock className="text-purple-400" />
                Recent Applications
              </h2>
              <Link to="/my-applications" className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1">
                View All <FaArrowRight className="text-xs" />
              </Link>
            </div>
            
            {stats?.recentApplications?.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🚀</div>
                <p className="text-white/60">No applications yet</p>
                <Link to="/jobs" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
                  Start applying →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.recentApplications?.map((app, index) => (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-white font-semibold">{app.job?.title || 'Untitled Job'}</p>
                      <p className="text-white/40 text-sm">{app.job?.client?.name || 'Unknown'} • ${app.job?.budget || 0}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      app.status === 'ACCEPTED' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
                      app.status === 'REJECTED' ? 'bg-red-500/20 text-red-400 border border-red-500/20' :
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                    }`}>
                      {app.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-white/30 text-sm flex items-center justify-center gap-2">
              <FaStar className="text-purple-400" />
              Keep learning, keep growing
              <FaStar className="text-pink-400" />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Client Dashboard
  if (user?.role === 'CLIENT') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-8">
        <div className="container-custom max-w-6xl">
          
          <motion.div {...fadeIn} className="mb-6">
            <p className="text-blue-300 text-sm font-medium tracking-wider uppercase">Welcome back</p>
            <h1 className="text-4xl font-bold text-white mt-1">
              {greeting}, {user.name.split(' ')[0]}! <span className="text-blue-400">🚀</span>
            </h1>
          </motion.div>

          {/* Client ID Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 shadow-2xl shadow-blue-500/30"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/20 rounded-full blur-2xl"></div>
            
            <div className="relative p-8 flex flex-wrap items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-4xl font-bold text-white border-4 border-white/20">
                  {user.name?.charAt(0) || 'C'}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/20">
                    👔 Client
                  </span>
                  {stats?.totalJobs >= 5 && (
                    <span className="px-3 py-1 bg-yellow-500/30 backdrop-blur-sm rounded-full text-xs font-semibold text-yellow-300 border border-yellow-500/30 flex items-center gap-1">
                      <FaMedal className="text-yellow-400" /> Pro
                    </span>
                  )}
                </div>
                <p className="text-white/80 flex items-center gap-2 text-sm">
                  <FaSchool className="text-blue-300" />
                  {user.university}
                  {user.course && <span className="text-white/50">• {user.course}</span>}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-white font-semibold">{stats?.rating?.toFixed(1) || '0'}</span>
                    <span className="text-white/50 text-xs">({stats?.totalReviews || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white/60">
                    <FaEnvelope className="text-sm" />
                    <span className="text-xs">{user.email}</span>
                  </div>
                </div>
              </div>
              <Link to="/profile" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 border border-white/20">
                ✏️ Edit
              </Link>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: FaBriefcase, label: 'Total Jobs', value: stats?.totalJobs || 0, color: 'from-blue-500 to-cyan-500' },
              { icon: FaClock, label: 'Open Jobs', value: stats?.openJobs || 0, color: 'from-yellow-500 to-orange-500' },
              { icon: FaCheckCircle, label: 'Completed', value: stats?.completed || 0, color: 'from-green-500 to-emerald-500' },
              { icon: FaUsers, label: 'Applicants', value: stats?.totalApplicants || 0, color: 'from-purple-500 to-pink-500' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} p-6 text-white shadow-lg`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <stat.icon className="text-3xl mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-80 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: '📝', label: 'Post a Job', desc: 'Create opportunity', link: '/create-job' },
              { icon: '💼', label: 'My Jobs', desc: 'View all jobs', link: '/jobs' },
              { icon: '👤', label: 'My Profile', desc: 'View & edit', link: '/profile' },
              { icon: '💬', label: 'Messages', desc: 'Connect', link: '/chat' },
            ].map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 + 0.3 }}
                whileHover={{ y: -5 }}
              >
                <Link to={action.link} className="block rounded-2xl p-5 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all hover:bg-white/10">
                  <div className="text-3xl mb-2">{action.icon}</div>
                  <p className="text-white font-semibold text-sm">{action.label}</p>
                  <p className="text-white/50 text-xs mt-0.5">{action.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Recent Jobs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-3xl p-6 bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FaBriefcase className="text-blue-400" />
                Recent Jobs
              </h2>
              <Link to="/jobs" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1">
                View All <FaArrowRight className="text-xs" />
              </Link>
            </div>
            
            {stats?.recentJobs?.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">📝</div>
                <p className="text-white/60">No jobs posted yet</p>
                <Link to="/create-job" className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-block">
                  Post your first job →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.recentJobs?.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-white font-semibold">{job.title}</p>
                      <p className="text-white/40 text-sm">${job.budget} • {job.category} • {job.applications?.length || 0} applicants</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      job.status === 'OPEN' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
                      job.status === 'COMPLETED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/20' :
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                    }`}>
                      {job.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-white/30 text-sm flex items-center justify-center gap-2">
              <FaRocket className="text-blue-400" />
              Build your team, grow your business
              <FaRocket className="text-cyan-400" />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Admin
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-8 flex items-center justify-center">
      <div className="rounded-3xl p-12 text-center bg-white/5 backdrop-blur-xl border border-white/10 max-w-md">
        <div className="text-7xl mb-4">👑</div>
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-white/60 mt-2">Welcome, {user?.name}!</p>
        <Link to="/admin" className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-purple-500/30">
          Go to Admin Panel →
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;