const db = require('../config/database');

class CompanyModel {
  static async getCompanyInfo() {
    try {
      const [rows] = await db.query('SELECT * FROM company_info LIMIT 1');
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async updateCompanyInfo(data) {
    try {
      const { company_name, slogan, mission, vision, about_us, phone, email, address } = data;
      const query = 'UPDATE company_info SET company_name = ?, slogan = ?, mission = ?, vision = ?, about_us = ?, phone = ?, email = ?, address = ? WHERE id = 1';
      const [result] = await db.query(query, [company_name, slogan, mission, vision, about_us, phone, email, address]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = CompanyModel;
