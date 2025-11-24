import { useState, useEffect } from 'react';
import { contactAPI } from '../services/api';

export const useContactInfo = () => {
  const [contactInfo, setContactInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        setLoading(true);
        const data = await contactAPI.getInfo();
        
        // Asegurarse de que data sea un array
        const contactArray = Array.isArray(data) ? data : [];
        
        setContactInfo(contactArray);
        setError(null);
      } catch (err) {
        setError(err.message);
        setContactInfo([]);
        console.error('Error fetching contact info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  return { contactInfo, loading, error };
};