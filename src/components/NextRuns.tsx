'use client';

import React from 'react';
import { Card } from './ui/Card';

interface NextRunsProps {
  nextRuns: Date[];
}

export const NextRuns: React.FC<NextRunsProps> = ({ nextRuns }) => {
  const formatDate = (date: Date | string) => {
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid date';
    }
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(dateObj);
  };

  return (
    <div className="space-y-3">
      {nextRuns.map((date, index) => (
        <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
          <div className="flex-shrink-0 mt-1">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-gray-900">{formatDate(date)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

