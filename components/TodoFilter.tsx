'use client';

import { FilterType } from '@/types/index';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodosCount: number;
  completedTodosCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  activeTodosCount,
  completedTodosCount
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: activeTodosCount + completedTodosCount },
    { label: 'Active', value: 'active', count: activeTodosCount },
    { label: 'Completed', value: 'completed', count: completedTodosCount }
  ];

  return (
    <div className="flex gap-2 pb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
            filter === f.value
              ? 'bg-violet-100 text-violet-700 shadow-sm'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value ? 'bg-violet-200 text-violet-600' : 'bg-gray-100 text-gray-400'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
