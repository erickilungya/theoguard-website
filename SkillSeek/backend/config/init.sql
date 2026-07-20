-- Create database (if not exists)
-- CREATE DATABASE skillseek;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  university VARCHAR(100) DEFAULT 'Not specified',
  role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'client', 'admin')),
  profile_picture TEXT DEFAULT '',
  bio TEXT,
  skills TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  company VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(50) NOT NULL CHECK (location IN ('Remote', 'On Campus', 'Hybrid')),
  budget VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Development', 'Design', 'Writing', 'Marketing', 'Data Science', 'Other')),
  posted_by INTEGER REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'in-progress')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
  applicant_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(job_id, applicant_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_jobs_posted_by ON jobs(posted_by);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_applications_job_id ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_applicant_id ON applications(applicant_id);

-- Create a trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample users
INSERT INTO users (name, email, password, university, role) 
VALUES 
  ('John Doe', 'john@example.com', 'hashed_password_here', 'MIT', 'student'),
  ('Jane Smith', 'jane@example.com', 'hashed_password_here', 'Harvard', 'client'),
  ('Bob Johnson', 'bob@example.com', 'hashed_password_here', 'Stanford', 'student')
ON CONFLICT (email) DO NOTHING;

-- Insert sample jobs
INSERT INTO jobs (title, company, description, location, budget, category, posted_by)
SELECT 
  'React Developer',
  'TechCorp',
  'Looking for a skilled React developer to build amazing web applications.',
  'Remote',
  '$500',
  'Development',
  id
FROM users WHERE email = 'john@example.com'
ON CONFLICT DO NOTHING;

INSERT INTO jobs (title, company, description, location, budget, category, posted_by)
SELECT 
  'UI/UX Designer',
  'DesignStudio',
  'Creative UI/UX designer needed for exciting projects.',
  'On Campus',
  '$400',
  'Design',
  id
FROM users WHERE email = 'jane@example.com'
ON CONFLICT DO NOTHING;