'use client';

import React from 'react';
import { Textarea } from './ui/Textarea';

interface CommandInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const COMMAND_EXAMPLES = [
  'python backup.py',
  'node index.js',
  'npm run build',
  '/usr/bin/pg_dump mydb > backup.sql',
];

export const CommandInput: React.FC<CommandInputProps> = ({
  value,
  onChange,
  error,
}) => {
  return (
    <div>
      <Textarea
        label="Command"
        placeholder="e.g., python backup.py or npm run build"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        rows={3}
        className="text-sm"
      />
      <p className="text-xs text-gray-500 mt-0.5">
        Enter the exact command you want to run. Use absolute paths for executables (e.g., &quot;/usr/bin/python3&quot;) if they&apos;re not in your PATH.
      </p>
      <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs font-semibold text-blue-900 mb-1">Examples:</p>
        <ul className="text-xs text-blue-800 space-y-0.5">
          <li>• <code className="bg-blue-100 px-1 rounded">python backup.py</code> - Python script</li>
          <li>• <code className="bg-blue-100 px-1 rounded">npm run build</code> - Node.js command</li>
          <li>• <code className="bg-blue-100 px-1 rounded">/usr/bin/pg_dump mydb</code> - Database backup</li>
          <li>• <code className="bg-blue-100 px-1 rounded">curl -X POST https://api.example.com/webhook</code> - API call</li>
        </ul>
      </div>
    </div>
  );
};

