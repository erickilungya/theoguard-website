const { query } = require('../config/database');

class Job {
  // Create a new job
  static async create(jobData) {
    const { title, company, description, location, budget, category, postedBy } = jobData;
    
    const result = await query(
      `INSERT INTO jobs (title, company, description, location, budget, category, posted_by) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [title, company, description, location, budget, category, postedBy]
    );
    
    return result.rows[0];
  }
  
  // Get all jobs
  static async findAll() {
    const result = await query(
      `SELECT j.*, u.name as posted_by_name, u.email as posted_by_email 
       FROM jobs j 
       LEFT JOIN users u ON j.posted_by = u.id 
       ORDER BY j.created_at DESC`
    );
    return result.rows;
  }
  
  // Find job by ID
  static async findById(id) {
    const result = await query(
      `SELECT j.*, u.name as posted_by_name, u.email as posted_by_email,
        (SELECT json_agg(json_build_object('id', a.id, 'name', a.name, 'email', a.email))
         FROM applications app
         JOIN users a ON app.applicant_id = a.id
         WHERE app.job_id = j.id) as applicants
       FROM jobs j 
       LEFT JOIN users u ON j.posted_by = u.id 
       WHERE j.id = $1`,
      [id]
    );
    return result.rows[0];
  }
  
  // Update job
  static async update(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;
    
    if (updates.title) {
      fields.push(`title = $${paramCount}`);
      values.push(updates.title);
      paramCount++;
    }
    if (updates.company) {
      fields.push(`company = $${paramCount}`);
      values.push(updates.company);
      paramCount++;
    }
    if (updates.description) {
      fields.push(`description = $${paramCount}`);
      values.push(updates.description);
      paramCount++;
    }
    if (updates.location) {
      fields.push(`location = $${paramCount}`);
      values.push(updates.location);
      paramCount++;
    }
    if (updates.budget) {
      fields.push(`budget = $${paramCount}`);
      values.push(updates.budget);
      paramCount++;
    }
    if (updates.category) {
      fields.push(`category = $${paramCount}`);
      values.push(updates.category);
      paramCount++;
    }
    if (updates.status) {
      fields.push(`status = $${paramCount}`);
      values.push(updates.status);
      paramCount++;
    }
    
    values.push(id);
    
    const result = await query(
      `UPDATE jobs SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${paramCount} 
       RETURNING *`,
      values
    );
    
    return result.rows[0];
  }
  
  // Delete job
  static async delete(id) {
    const result = await query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);
    return result.rows[0];
  }
  
  // Get jobs by user
  static async findByUser(userId) {
    const result = await query(
      `SELECT * FROM jobs WHERE posted_by = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  }
  
  // Apply to job
  static async apply(jobId, applicantId, coverLetter) {
    const result = await query(
      `INSERT INTO applications (job_id, applicant_id, cover_letter) 
       VALUES ($1, $2, $3) 
       RETURNING *`,
      [jobId, applicantId, coverLetter]
    );
    return result.rows[0];
  }
}

module.exports = Job;