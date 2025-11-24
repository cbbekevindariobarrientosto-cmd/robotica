const ContactModel = require('../models/contactModel');

class ContactController {
  static async getAllContactInfo(req, res) {
    try {
      const contacts = await ContactModel.getAllContactInfo();
      res.status(200).json({ success: true, count: contacts.length, data: contacts });
    } catch (error) {
      console.error('Error al obtener información de contacto:', error);
      res.status(500).json({ success: false, message: 'Error al obtener información de contacto', error: error.message });
    }
  }

  static async getContactByType(req, res) {
    try {
      const { type } = req.params;
      const contacts = await ContactModel.getContactByType(type);
      res.status(200).json({ success: true, count: contacts.length, data: contacts });
    } catch (error) {
      console.error('Error al obtener contacto por tipo:', error);
      res.status(500).json({ success: false, message: 'Error al obtener contacto por tipo', error: error.message });
    }
  }

  static async getPrimaryContact(req, res) {
    try {
      const contacts = await ContactModel.getPrimaryContact();
      res.status(200).json({ success: true, count: contacts.length, data: contacts });
    } catch (error) {
      console.error('Error al obtener contacto principal:', error);
      res.status(500).json({ success: false, message: 'Error al obtener contacto principal', error: error.message });
    }
  }
}

module.exports = ContactController;
