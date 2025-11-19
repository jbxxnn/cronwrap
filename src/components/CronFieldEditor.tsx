'use client';

import React, { useState, useEffect } from 'react';
import { CronFields, parseCronFields, buildCronExpression, validateCronField } from '@/lib/cron/cronFields';
import { Input } from './ui/Input';

interface CronFieldEditorProps {
  cronExpression: string;
  onChange: (cronExpression: string) => void;
  error?: string;
}

const FIELD_LABELS = {
  minute: 'Minute (0-59)',
  hour: 'Hour (0-23)',
  day: 'Day of Month (1-31)',
  month: 'Month (1-12)',
  weekday: 'Day of Week (0-6)',
};

const FIELD_PLACEHOLDERS = {
  minute: '* or 0-59',
  hour: '* or 0-23',
  day: '* or 1-31',
  month: '* or 1-12',
  weekday: '* or 0-6',
};

export const CronFieldEditor: React.FC<CronFieldEditorProps> = ({
  cronExpression,
  onChange,
  error,
}) => {
  const [fields, setFields] = useState<CronFields>({
    minute: '*',
    hour: '*',
    day: '*',
    month: '*',
    weekday: '*',
  });

  // Update fields when cronExpression changes externally
  useEffect(() => {
    if (cronExpression) {
      const parsed = parseCronFields(cronExpression);
      if (parsed) {
        setFields(parsed);
      }
    }
  }, [cronExpression]);

  const handleFieldChange = (fieldName: keyof CronFields, value: string) => {
    const newFields = { ...fields, [fieldName]: value };
    setFields(newFields);
    
    // Build new cron expression
    const newCron = buildCronExpression(newFields);
    onChange(newCron);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Cron Expression Fields
      </label>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(fields) as Array<keyof CronFields>).map((fieldName) => (
          <div key={fieldName}>
            <Input
              label={FIELD_LABELS[fieldName]}
              value={fields[fieldName]}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              placeholder={FIELD_PLACEHOLDERS[fieldName]}
              className="text-sm"
            />
          </div>
        ))}
      </div>
      <div className="mt-2">
        <div className="text-xs text-gray-500">
          <strong>Current expression:</strong>{' '}
          <code className="bg-gray-100 px-1 py-0.5 rounded">
            {buildCronExpression(fields)}
          </code>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

