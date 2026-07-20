const { query } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Create a new user
  static async create(userData) {
    const { name, email, password, university, role = 'student' } = userData;
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const result = await query(
      `INSERT INTO users (name, email, password, university, role) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, name, email, university, role, created_at`,
      [name, email, hashedPassword, university, role]
    );
    
    return result.rows[0];
  }
  
  // Find user by email
  static async findByEmail(email) {
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }
  
  // Find user by ID
  static async findById(id) {
    const result = await query(
      'SELECT id, name, email, university, role, profile_picture, bio, skills, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }
  
  // Get all users
  static async findAll() {
    const result = await query(
      'SELECT id, name, email, university, role, created_at FROM users ORDER BY created_at DESC'
    );
    return result.rows;
  }
  
  // Update user
  static async update(id, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;
    
    if (updates.name) {
      fields.push(`name = $${paramCount}`);
      values.push(updates.name);
      paramCount++;
    }
    if (updates.email) {
      fields.push(`email = $${paramCount}`);
      values.push(updates.email);
      paramCount++;
    }
    if (updates.university) {
      fields.push(`university = $${paramCount}`);
      values.push(updates.university);
      paramCount++;
    }
    if (updates.bio) {
      fields.push(`bio = $${paramCount}`);
      values.push(updates.bio);
      paramCount++;
    }
    if (updates.skills) {
      fields.push(`skills = $${paramCount}`);
      values.push(updates.skills);
      paramCount++;
    }
    
    values.push(id);
    
    const result = await query(
      `UPDATE users SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${paramCount} 
       RETURNING id, name, email, university, role, bio, skills, created_at`,
      values
    );
    
    return result.rows[0];
  }
  
  // Compare password
  static async comparePassword(inputPassword, hashedPassword) {
    return await bcrypt.compare(inputPassword, hashedPassword);
  }
}

module.exports = User;