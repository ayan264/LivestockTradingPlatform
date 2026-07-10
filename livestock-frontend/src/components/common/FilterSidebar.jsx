import React from 'react';

const LIVESTOCK_TYPES = [
  'cattle', 'sheep', 'goat', 'pig', 'poultry', 'horse', 'other'
];

const FilterSidebar = ({ filters, onFilterChange }) => {
  const handleChange = (key, value) => {
    onFilterChange({ [key]: value });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Filters</h3>
      
      <div className="space-y-5">
        {/* Livestock Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Livestock Type</label>
          <select
            value={filters.type || ''}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200"
          >
            <option value="">All Types</option>
            {LIVESTOCK_TYPES.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        {/* Breed */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Breed</label>
          <input
            type="text"
            value={filters.breed || ''}
            onChange={(e) => handleChange('breed', e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200"
            placeholder="e.g., Angus"
          />
        </div>
        
        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
          <input
            type="text"
            value={filters.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200"
            placeholder="City or region"
          />
        </div>
        
        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price Range</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={filters.minPrice || ''}
              onChange={(e) => handleChange('minPrice', e.target.value)}
              className="w-1/2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200"
              placeholder="Min"
            />
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) => handleChange('maxPrice', e.target.value)}
              className="w-1/2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200"
              placeholder="Max"
            />
          </div>
        </div>
        
        {/* Clear Filters */}
        <button
          onClick={() => {
            onFilterChange({
              type: '',
              breed: '',
              minPrice: '',
              maxPrice: '',
              location: '',
              search: filters.search || '',
            });
          }}
          className="w-full py-2.5 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-semibold rounded-xl transition-all duration-300"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;