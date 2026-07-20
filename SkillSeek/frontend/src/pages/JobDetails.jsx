import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJob = async () => {
    setLoading(true);
    try {
      // Simulate fetching job details from backend
      // Replace this with your actual API call
      const jobs = [
        { id: 1, title: 'React Developer', company: 'TechCorp', location: 'Remote', budget: '$500', category: 'Development', description: 'Looking for a skilled React developer to build amazing web applications.', applicants: 5 },
        { id: 2, title: 'UI/UX Designer', company: 'DesignStudio', location: 'On Campus', budget: '$400', category: 'Design', description: 'Creative UI/UX designer needed for exciting projects.', applicants: 3 },
        { id: 3, title: 'Content Writer', company: 'ContentHub', location: 'Remote', budget: '$300', category: 'Writing', description: 'Talented content writer for blog posts and articles.', applicants: 2 },
        { id: 4, title: 'Mobile App Developer', company: 'AppMakers', location: 'On Campus', budget: '$600', category: 'Development', description: 'Build cross-platform mobile apps using React Native.', applicants: 4 },
        { id: 5, title: 'Digital Marketing Specialist', company: 'MarketPro', location: 'Remote', budget: '$450', category: 'Marketing', description: 'Manage social media and digital campaigns.', applicants: 6 },
        { id: 6, title: 'Data Analyst', company: 'DataCorp', location: 'On Campus', budget: '$550', category: 'Data Science', description: 'Analyze data and create meaningful insights.', applicants: 3 },
      ];
      
      const found = jobs.find(j => j.id === parseInt(id));
      setJob(found || null);
    } catch (error) {
      console.error('Error fetching job:', error);
      setJob(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p className="text-gray-400">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-400">Job Not Found</h2>
          <Link to="/jobs" className="text-purple-400 hover:text-purple-300 mt-4 inline-block">
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/jobs" className="text-purple-400 hover:text-purple-300 mb-6 inline-block">
          ← Back to Jobs
        </Link>
        
        <div className="bg-gray-800 rounded-xl p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">{job.title}</h1>
              <p className="text-gray-400 mt-1">{job.company}</p>
            </div>
            <span className="bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full">
              New Opportunity
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-gray-400 text-sm">📍 Location</p>
              <p className="font-semibold">{job.location}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">💰 Budget</p>
              <p className="font-semibold text-purple-400">{job.budget}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">📂 Category</p>
              <p className="font-semibold">{job.category}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">👥 Applicants</p>
              <p className="font-semibold">{job.applicants}+ applied</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-gray-400 text-sm">📝 Description</p>
            <p className="mt-2 text-gray-300">{job.description}</p>
          </div>

          <button className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-600 hover:opacity-90 py-3 rounded-lg font-semibold transition">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;