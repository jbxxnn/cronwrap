'use client';

import React from 'react';
import { Input } from './ui/Input';

interface LogPathInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const LogPathInput: React.FC<LogPathInputProps> = ({
  value,
  onChange,
  error,
}) => {
  return (
    <div>
      <Input
        label="Log Path (Optional)"
        placeholder="e.g., /var/log/cron/my-job.log"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        className="text-sm"
      />
      <p className="text-xs text-gray-500 mt-0.5">
        Enter the absolute path where stdout and stderr will be logged. Default: /var/log/cron-job.log
      </p>
      <div className="mt-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-xs text-gray-700">
          <strong className="font-semibold">Note:</strong> The log directory will be created automatically if it doesn&apos;t exist. 
          Both standard output and errors will be appended to this file.
        </p>
      </div>
    </div>
  );
};

