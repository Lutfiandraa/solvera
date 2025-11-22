import { Suspense, lazy, useMemo } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import { useJobs } from './hooks/useJobs';

// Lazy load JobCard for performance
const JobCard = lazy(() => import('./components/JobCard'));

function App() {
  const { jobs, loading, error, page, totalPages, setPage, setSearch, search } = useJobs();

  // Memoize job list to avoid unnecessary re-renders
  const jobList = useMemo(() => {
    if (loading) {
      return (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading jobs...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12">
          <p className="text-red-600 text-lg font-semibold">Error: {error}</p>
          <p className="text-gray-600 mt-2">Please try again later.</p>
        </div>
      );
    }

    if (jobs.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No jobs found. Try a different search term.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Suspense fallback={<div className="text-center">Loading cards...</div>}>
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              description={job.description}
            />
          ))}
        </Suspense>
      </div>
    );
  }, [jobs, loading, error]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900">Job Search</h1>
            <p className="text-gray-600 mt-1">Find your dream job</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <SearchBar value={search} onChange={setSearch} />
          {jobList}
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;

