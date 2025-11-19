'use client';

import React, { useState, useEffect } from 'react';
import { Input } from './ui/Input';

interface ScheduleInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const SCHEDULE_EXAMPLES = [
  'Every 5 minutes',
  'Every hour',
  'Daily at midnight',
  'Daily at 3am',
  'Every Monday at 9am',
  'Every Tuesday at 3pm',
  'Weekly',
  'Monthly',
];

export const ScheduleInput: React.FC<ScheduleInputProps> = ({
  value,
  onChange,
  error,
}) => {
  const [showExamples, setShowExamples] = useState(false);

  return (
    <div className="w-full">
      <Input
        label="Schedule"
        placeholder="e.g., Every 5 minutes, Daily at 3am, or 0 5 * * *"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm"
      />
      <p className="text-xs text-gray-500 mt-0.5">
        Enter a cron expression (e.g., &quot;0 5 * * *&quot;) or natural language (e.g., &quot;Every Tuesday at 3pm&quot;). The cron field editor below will update automatically.
      </p>
      <div className="mt-2">
        <button
          type="button"
          onClick={() => setShowExamples(!showExamples)}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          {showExamples ? 'Hide' : 'Show'} examples
        </button>
        {showExamples && (
          <div className="mt-2 p-3 bg-gray-50 rounded-md">
            <p className="text-xs text-gray-600 mb-2">Click to use:</p>
            <div className="flex flex-wrap gap-2">
              {SCHEDULE_EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    onChange(example);
                    setShowExamples(false);
                  }}
                  className="px-2 py-1 text-xs bg-white border border-gray-300 rounded hover:bg-gray-100"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

