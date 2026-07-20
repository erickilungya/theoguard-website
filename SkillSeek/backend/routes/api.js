const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Job = require('../models/Job');

// ============ TEST ROUTES ============
router.get('/test', (req, res) => {
  res.json({ message: 'API is working! 🚀' });
});

// ============ AUTH ROUTES ============

// Register a new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, university } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      university
    });

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to SkillSeek 🎉',
      token,
      user
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isMatch = await User.comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    // Remove password from response
    delete user.password;

    res.status(200).json({
      success: true,
      message: 'Login successful! Welcome back! 🎉',
      token,
      user
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
});

// ============ USER ROUTES ============

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users'
    });
  }
});

// Get single user
router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user'
    });
  }
});

// ============ JOB ROUTES ============

// Create a job
router.post('/jobs', async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Job posted successfully! 🎉',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating job'
    });
  }
});

// Get all jobs
router.get('/jobs', async (req, res) => {
  try {
    const jobs = await Job.findAll();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs'
    });
  }
});

// Get single job
router.get('/jobs/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching job'
    });
  }
});

// Update job
router.put('/jobs/:id', async (req, res) => {
  try {
    const job = await Job.update(req.params.id, req.body);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    res.json({
      success: true,
      message: 'Job updated successfully!',
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating job'
    });
  }
});

// Delete job
router.delete('/jobs/:id', async (req, res) => {
  try {
    const job = await Job.delete(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    res.json({
      success: true,
      message: 'Job deleted successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting job'
    });
  }
});

// Apply to a job
router.post('/jobs/:id/apply', async (req, res) => {
  try {
    const { applicantId, coverLetter } = req.body;
    const application = await Job.apply(req.params.id, applicantId, coverLetter);
    
    res.json({
      success: true,
      message: 'Application submitted successfully! 🎉',
      application
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied to this job'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error applying to job'
    });
  }
});

module.exports = router;