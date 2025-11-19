'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ScheduleInput } from './ScheduleInput';
import { CronFieldEditor } from './CronFieldEditor';
import { parseNaturalLanguage } from '@/lib/cron/parser';
import { validateCronExpression } from '@/lib/cron/validator';

interface HybridSchedulePickerProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const HybridSchedulePicker: React.FC<HybridSchedulePickerProps> = ({
  value,
  onChange,
  error,
}) => {
  const [showCronFields, setShowCronFields] = useState(false);
  const [cronExpression, setCronExpression] = useState('');
  const [naturalLanguage, setNaturalLanguage] = useState('');
  const isInternalUpdate = useRef(false);

  // Initialize: if value is a valid cron expression, parse it; otherwise treat as natural language
  useEffect(() => {
    if (isInternalUpdate.current) {
      isInternalUpdate.current = false;
      return;
    }

    if (value) {
      if (validateCronExpression(value)) {
        setCronExpression(value);
        setNaturalLanguage('');
        setShowCronFields(true);
      } else {
        setNaturalLanguage(value);
        // Try to parse natural language to get cron expression
        const parsed = parseNaturalLanguage(value);
        if (parsed.cronExpression) {
          setCronExpression(parsed.cronExpression);
        }
      }
    } else {
      // Reset when value is cleared
      setCronExpression('');
      setNaturalLanguage('');
    }
  }, [value]);

  // Handle natural language input change
  const handleNaturalLanguageChange = (text: string) => {
    setNaturalLanguage(text);
    isInternalUpdate.current = true;
    
    // Try to parse it
    const parsed = parseNaturalLanguage(text);
    if (parsed.cronExpression) {
      setCronExpression(parsed.cronExpression);
      onChange(parsed.cronExpression);
    } else if (validateCronExpression(text)) {
      // If it's a valid cron expression, use it directly
      setCronExpression(text);
      onChange(text);
    } else {
      // Pass through the natural language text
      onChange(text);
    }
  };

  // Handle cron field editor change
  const handleCronFieldChange = (cronExpr: string) => {
    setCronExpression(cronExpr);
    setNaturalLanguage(''); // Clear natural language when editing fields
    isInternalUpdate.current = true;
    onChange(cronExpr);
  };

  return (
    <div className="w-full space-y-4">
      {/* Natural Language Input */}
      <div>
        <ScheduleInput
          value={naturalLanguage || value}
          onChange={handleNaturalLanguageChange}
          error={error}
        />
      </div>

      {/* Toggle for Cron Fields */}
      <div className="flex items-center justify-between">
        <div>
          <button
            type="button"
            onClick={() => setShowCronFields(!showCronFields)}
            className="text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            {showCronFields ? '▼ Hide' : '▶ Show'} Cron Field Editor
          </button>
          <p className="text-xs text-gray-500 mt-0.5">
            Advanced: Edit individual cron fields (minute, hour, day, month, weekday)
          </p>
        </div>
        {cronExpression && (
          <div className="text-sm text-gray-600">
            <strong>Cron:</strong>{' '}
            <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">
              {cronExpression}
            </code>
          </div>
        )}
      </div>

      {/* Cron Field Editor (Collapsible) */}
      {showCronFields && (
        <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-gray-600 mb-3">
            <strong className="font-semibold">Tip:</strong> Edit the fields below to fine-tune your schedule. 
            Use <code className="bg-gray-200 px-1 rounded">*</code> for &quot;every&quot;, <code className="bg-gray-200 px-1 rounded">*/5</code> for &quot;every 5&quot;, 
            or specific numbers. Changes here will update the cron expression above.
          </p>
          <CronFieldEditor
            cronExpression={cronExpression || value}
            onChange={handleCronFieldChange}
            error={error}
          />
        </div>
      )}
    </div>
  );
};

