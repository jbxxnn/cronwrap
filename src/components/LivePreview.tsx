'use client';

import React from 'react';
import { Card } from './ui/Card';

interface LivePreviewProps {
  cronExpression: string;
  wrapperScript: string;
}

export const LivePreview: React.FC<LivePreviewProps> = ({
  cronExpression,
  wrapperScript,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card title="Cron Expression">
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <code className="text-sm font-mono text-gray-800 break-all">
            {cronExpression || 'Enter a schedule to see cron expression'}
          </code>
        </div>
      </Card>
      
      <Card title="Generated Wrapper Script">
        <div className="bg-gray-900 p-4 rounded border border-gray-700 overflow-x-auto">
          <pre className="text-sm font-mono text-green-400 whitespace-pre-wrap break-words">
            {wrapperScript || 'Fill in the form to see generated script'}
          </pre>
        </div>
      </Card>
    </div>
  );
};

