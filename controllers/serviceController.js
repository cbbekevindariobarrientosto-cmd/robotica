const ServiceModel = require('../models/serviceModel');

class ServiceController {
  static async getAllServices(req, res) {
    try {
      const services = await ServiceModel.getAllServices();
      res.status(200).json({ success: true, count: services.length, data: services });
    } catch (error) {
      console.error('Error al obtener servicios:', error);
      res.status(500).json({ success: false, message: 'Error al obtener servicios', error: error.message });
    }
  }

  static async getServiceById(req, res) {
    try {
      const { id } = req.params;
      const service = await ServiceModel.getServiceById(id);
      if (!service) {
        return res.status(404).json({ success: false, message: 'Servicio no encontrado' });
      }
      res.status(200).json({ success: true, data: service });
    } catch (error) {
      console.error('Error al obtener servicio:', error);
      res.status(500).json({ success: false, message: 'Error al obtener servicio', error: error.message });
    }
  }

  static async createService(req, res) {
    try {
      const result = await ServiceModel.createService(req.body);
      res.status(201).json({ success: true, message: 'Servicio creado correctamente', data: { id: result.insertId } });
    } catch (error) {
      console.error('Error al crear servicio:', error);
      res.status(500).json({ success: false, message: 'Error al crear servicio', error: error.message });
    }
  }

  static async updateService(req, res) {
    try {
      const { id } = req.params;
      const result = await ServiceModel.updateService(id, req.body);
      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Servicio no encontrado' });
      }
      res.status(200).json({ success: true, message: 'Servicio actualizado correctamente' });
    } catch (error) {
      console.error('Error al actualizar servicio:', error);
      res.status(500).json({ success: false, message: 'Error al actualizar servicio', error: error.message });
    }
  }

  static async deleteService(req, res) {
    try {
      const { id } = req.params;
      const result = await ServiceModel.deleteService(id);
      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Servicio no encontrado' });
      }
      res.status(200).json({ success: true, message: 'Servicio eliminado correctamente' });
    } catch (error) {
      console.error('Error al eliminar servicio:', error);
      res.status(500).json({ success: false, message: 'Error al eliminar servicio', error: error.message });
    }
  }
}

module.exports = ServiceController;
