import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/jobs');
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Available Jobs</h1>
          <p className="text-gray-400 mt-1">Find freelance opportunities from students and clients</p>
        </div>
        {user && user.role === 'CLIENT' && (
          <Link
            to="/create-job"
            className="btn-primary"
          >
            + Post a Job
          </Link>
        )}
      </div>

      {/* Jobs Grid */}
      {jobs.length === 0 ? (
        <div className="text-center py-16 glass-card rounded-3xl">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-gray-400 text-lg">No jobs available yet</p>
          <p className="text-gray-500 text-sm mt-2">Check back later or post a new job</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div key={job.id} className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-lg font-bold text-white line-clamp-1">{job.title}</h2>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  job.status === 'OPEN' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
                  job.status === 'COMPLETED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/20' :
                  'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                }`}>
                  {job.status}
                </span>
              </div>

              <p className="text-gray-400 text-sm line-clamp-2 mb-4">{job.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-2xl font-bold text-purple-400">${job.budget}</p>
                  <p className="text-xs text-gray-500">{job.category}</p>
                </div>
                <span className="text-xs text-gray-500">
                  {job.isRemote ? '🌐 Remote' : job.location || 'On-site'}
                </span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="text-sm text-gray-400">
                  <p>{job.client?.name || 'Unknown'}</p>
                  <p className="text-xs text-gray-500">{job.client?.university || ''}</p>
                </div>
                <Link
                  to={`/jobs/${job.id}`}
                  className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105 border border-purple-500/20"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;