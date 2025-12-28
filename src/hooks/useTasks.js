// hooks/useTasks.js
import { useState, useEffect, useMemo } from 'react';

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem('tasks_v2');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load tasks from localStorage', error);
      return [];
    }
  });

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'title'

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('tasks_v2', JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage', error);
    }
  }, [tasks]);

  const filteredAndSearchedTasks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    // 1. Filter by status and search term
    let result = tasks.filter((task) => {
      const isDone = task.status === 'Done';

      const matchesFilter =
        filter === 'All' ||
        (filter === 'Pending' && !isDone) ||
        (filter === 'Done' && isDone);

      const taskTitle = (task.title || '').toLowerCase();
      const matchesSearch = query === '' || taskTitle.includes(query);

      return matchesFilter && matchesSearch;
    });

    // 2. Sort the filtered results
    return [...result].sort((a, b) => {
      if (sortBy === 'date') {
        // Soonest due date first; tasks with no due date go to the bottom
        const timeA = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        const timeB = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;

        if (timeA !== timeB) {
          return timeA - timeB; // ascending: earlier dates first
        }

        // Tiebreaker: newest created tasks first
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }

      if (sortBy === 'title') {
        // Case-insensitive alphabetical sorting
        return (a.title || '').localeCompare(b.title || '', undefined, {
          sensitivity: 'base',
        });
      }

      return 0;
    });
  }, [tasks, filter, searchTerm, sortBy]);

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      status: taskData.status || 'Pending',
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);

    // Optional: reset filter/search so new task is visible
    if (filter !== 'All') setFilter('All');
    if (searchTerm.trim() !== '') setSearchTerm('');
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? { ...t, ...updatedTask } : t))
    );
  };

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  return {
    filteredAndSearchedTasks,
    addTask,
    updateTask,
    deleteTask,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
  };
}