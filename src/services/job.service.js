/**
 * Job Service
 * Handles API calls to backend server (/api/jobs)
 * Backend will proxy requests to dummyjson.com/jobs
 */
export async function getJobs({ search = '', limit = 10, skip = 0 }) {
  try {
    const queryParams = new URLSearchParams({
      limit: limit.toString(),
      skip: skip.toString(),
    });

    if (search.trim()) {
      queryParams.append('search', search.trim());
    }

    // Fetch from our own backend API
    const response = await fetch(
      `/api/jobs?${queryParams.toString()}`
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`Failed to fetch jobs: ${error.message}`);
  }
}

