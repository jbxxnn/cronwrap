'use client';

import React from 'react';
import { Input } from './ui/Input';

interface WorkingDirInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const WorkingDirInput: React.FC<WorkingDirInputProps> = ({
  value,
  onChange,
  error,
}) => {
  return (
    <div>
      <Input
        label="Working Directory"
        placeholder="e.g., /home/user/my-project"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        className="text-sm"
      />
      <p className="text-xs text-gray-500 mt-0.5">
        Enter the absolute path to the directory where the command should run. This ensures relative paths in your command work correctly.
      </p>
      <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-800">
          <strong className="font-semibold">Important:</strong> Use an absolute path (starting with /). 
          The wrapper script will <code className="bg-amber-100 px-1 rounded">cd</code> into this directory before running your command.
        </p>
      </div>
    </div>
  );
};

