import { memo } from 'react';

/**
 * JobCard Component
 * Props: title, company, location, description
 * Optimized with React.memo
 */
const JobCard = memo(function JobCard({ title, company, location, description }) {
  const handleClick = () => {
    console.log('Job clicked:', { title, company, location });
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
        <span className="font-medium">{company}</span>
        <span className="text-gray-400">•</span>
        <span>{location}</span>
      </div>
      <p className="text-gray-700 line-clamp-3">{description}</p>
    </div>
  );
});

export default JobCard;

