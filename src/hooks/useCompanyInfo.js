import { useState, useEffect } from 'react';
import { companyAPI } from '../services/api';

export const useCompanyInfo = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        setLoading(true);
        const data = await companyAPI.getInfo();
        setCompanyInfo(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching company info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyInfo();
  }, []);

  return { companyInfo, loading, error };
};
