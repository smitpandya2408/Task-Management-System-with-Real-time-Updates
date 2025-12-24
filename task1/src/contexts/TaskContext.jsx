import { createContext, useState, useCallback, useEffect } from 'react';
import { taskAPI } from '../utils/api';

export const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });

  const fetchTasks = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskAPI.getTasks(filters);
      setTasks(response.data.tasks || response.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch tasks';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const response = await taskAPI.getTaskStats();
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    setError(null);
    try {
      const response = await taskAPI.createTask(taskData);
      const newTask = response.data.task || response.data;
      setTasks((prevTasks) => [...prevTasks, newTask]);
      await fetchStats();
      return newTask;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create task';
      setError(errorMessage);
      throw err;
    }
  }, [fetchStats]);

  const updateTask = useCallback(async (id, taskData) => {
    setError(null);
    try {
      const response = await taskAPI.updateTask(id, taskData);
      const updatedTask = response.data.task || response.data;
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task))
      );
      await fetchStats();
      return updatedTask;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update task';
      setError(errorMessage);
      throw err;
    }
  }, [fetchStats]);

  const deleteTask = useCallback(async (id) => {
    setError(null);
    try {
      await taskAPI.deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
      await fetchStats();
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete task';
      setError(errorMessage);
      throw err;
    }
  }, [fetchStats]);

  const value = {
    tasks,
    loading,
    error,
    stats,
    fetchTasks,
    fetchStats,
    createTask,
    updateTask,
    deleteTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
