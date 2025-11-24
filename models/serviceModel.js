const db = require('../config/database');

class ServiceModel {
  static async getAllServices() {
    try {
      const query = 'SELECT id, title, description, icon, display_order FROM services WHERE is_active = TRUE ORDER BY display_order ASC';
      const [rows] = await db.query(query);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getServiceById(id) {
    try {
      const query = 'SELECT * FROM services WHERE id = ? AND is_active = TRUE';
      const [rows] = await db.query(query, [id]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async createService(data) {
    try {
      const { title, description, icon, display_order } = data;
      const query = 'INSERT INTO services (title, description, icon, display_order) VALUES (?, ?, ?, ?)';
      const [result] = await db.query(query, [title, description, icon, display_order || 0]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async updateService(id, data) {
    try {
      const { title, description, icon, display_order } = data;
      const query = 'UPDATE services SET title = ?, description = ?, icon = ?, display_order = ? WHERE id = ?';
      const [result] = await db.query(query, [title, description, icon, display_order, id]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async deleteService(id) {
    try {
      const query = 'UPDATE services SET is_active = FALSE WHERE id = ?';
      const [result] = await db.query(query, [id]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ServiceModel;
