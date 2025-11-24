const CompanyModel = require('../models/companyModel');

class CompanyController {
  static async getCompanyInfo(req, res) {
    try {
      const companyInfo = await CompanyModel.getCompanyInfo();
      if (!companyInfo) {
        return res.status(404).json({ success: false, message: 'No se encontró información de la empresa' });
      }
      res.status(200).json({ success: true, data: companyInfo });
    } catch (error) {
      console.error('Error al obtener información de la empresa:', error);
      res.status(500).json({ success: false, message: 'Error al obtener información de la empresa', error: error.message });
    }
  }

  static async updateCompanyInfo(req, res) {
    try {
      const result = await CompanyModel.updateCompanyInfo(req.body);
      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'No se pudo actualizar la información' });
      }
      res.status(200).json({ success: true, message: 'Información de la empresa actualizada correctamente' });
    } catch (error) {
      console.error('Error al actualizar información de la empresa:', error);
      res.status(500).json({ success: false, message: 'Error al actualizar información de la empresa', error: error.message });
    }
  }
}

module.exports = CompanyController;
