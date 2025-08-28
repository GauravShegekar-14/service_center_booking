import pool from "../config/db.js";

class UserRepository {
  static async findAll() {
    const [rows] = await pool.query("SELECT * FROM users");
    return rows;
  }
}

export default UserRepository;
