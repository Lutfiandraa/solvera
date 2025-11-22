import { useState, useEffect, useCallback } from 'react';
import { getJobs } from '../services/job.service';

const ITEMS_PER_PAGE = 10;

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [total, setTotal] = useState(0);

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const skip = (page - 1) * ITEMS_PER_PAGE;
      const data = await getJobs({
        search,
        limit: ITEMS_PER_PAGE,
        skip,
      });

      setJobs(data.jobs || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handlePageChange = useCallback((newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [totalPages]);

  const handleSearchChange = useCallback((newSearch) => {
    setSearch(newSearch);
    setPage(1); // Reset to first page on new search
  }, []);

  return {
    jobs,
    loading,
    error,
    page,
    totalPages,
    total,
    search,
    setPage: handlePageChange,
    setSearch: handleSearchChange,
  };
}

