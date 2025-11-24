const db = require('../config/database');

class ContactModel {
  static async getAllContactInfo() {
    try {
      const query = 'SELECT * FROM contact_info ORDER BY is_primary DESC';
      const [rows] = await db.query(query);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getContactByType(type) {
    try {
      const query = 'SELECT * FROM contact_info WHERE type = ?';
      const [rows] = await db.query(query, [type]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getPrimaryContact() {
    try {
      const query = 'SELECT * FROM contact_info WHERE is_primary = TRUE';
      const [rows] = await db.query(query);
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ContactModel;
