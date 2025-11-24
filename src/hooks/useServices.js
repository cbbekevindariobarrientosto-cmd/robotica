import { useState, useEffect } from 'react';
import { servicesAPI } from '../services/api';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const data = await servicesAPI.getAll();
        
        // Asegurarse de que data sea un array
        const servicesArray = Array.isArray(data) ? data : [];
        
        // Ordenar por display_order
        const sortedServices = servicesArray.sort((a, b) => 
          (a.display_order || 0) - (b.display_order || 0)
        );
        
        setServices(sortedServices);
        setError(null);
      } catch (err) {
        setError(err.message);
        setServices([]);
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return { services, loading, error };
};