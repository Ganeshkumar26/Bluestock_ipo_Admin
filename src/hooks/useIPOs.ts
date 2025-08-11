import { useState, useEffect } from 'react';
import { IPO, DashboardStats } from '../types';

const API_BASE_URL = 'http://localhost:5001/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const useIPOs = () => {
  const [ipos, setIPOs] = useState<IPO[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    totalIPOs: 0,
    iposInGain: 0,
    iposInLoss: 0,
    upcoming: 0,
    newListed: 0,
    ongoing: 0
  });

  const fetchIPOs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/ipos`, {
        headers: getAuthHeaders()
      });

      const data = await response.json();
      if (data.success) {
        setIPOs(data.data);
      }
    } catch (error) {
      console.error('Error fetching IPOs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/stats`, {
        headers: getAuthHeaders()
      });

      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      fetchIPOs();
      fetchStats();
    }
  }, []);

  const addIPO = async (ipo: Omit<IPO, 'id'>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/ipos`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(ipo)
      });

      const data = await response.json();
      if (data.success) {
        await fetchIPOs();
        await fetchStats();
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Error adding IPO:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const updateIPO = async (id: string, updates: Partial<IPO>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/ipos/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updates)
      });

      const data = await response.json();
      if (data.success) {
        await fetchIPOs();
        await fetchStats();
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Error updating IPO:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const deleteIPO = async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/ipos/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      const data = await response.json();
      if (data.success) {
        await fetchIPOs();
        await fetchStats();
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Error deleting IPO:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  return { ipos, stats, loading, addIPO, updateIPO, deleteIPO, fetchIPOs, fetchStats };
};