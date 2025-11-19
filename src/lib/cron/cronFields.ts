/**
 * Utility functions for working with cron expression fields
 */

export interface CronFields {
  minute: string;
  hour: string;
  day: string;
  month: string;
  weekday: string;
}

/**
 * Parse a cron expression into individual fields
 */
export function parseCronFields(cronExpression: string): CronFields | null {
  const parts = cronExpression.trim().split(/\s+/);
  
  if (parts.length < 5) {
    return null;
  }
  
  return {
    minute: parts[0] || '*',
    hour: parts[1] || '*',
    day: parts[2] || '*',
    month: parts[3] || '*',
    weekday: parts[4] || '*',
  };
}

/**
 * Build a cron expression from individual fields
 */
export function buildCronExpression(fields: CronFields): string {
  return `${fields.minute} ${fields.hour} ${fields.day} ${fields.month} ${fields.weekday}`;
}

/**
 * Validate individual cron field
 */
export function validateCronField(field: string, type: 'minute' | 'hour' | 'day' | 'month' | 'weekday'): boolean {
  if (field === '*' || field === '') {
    return true;
  }
  
  // Handle ranges, lists, and step values
  if (field.includes(',') || field.includes('-') || field.includes('/')) {
    // Basic validation - more complex validation could be added
    return /^[\d\*,\-\/]+$/.test(field);
  }
  
  const num = parseInt(field, 10);
  
  if (isNaN(num)) {
    return false;
  }
  
  switch (type) {
    case 'minute':
      return num >= 0 && num <= 59;
    case 'hour':
      return num >= 0 && num <= 23;
    case 'day':
      return num >= 1 && num <= 31;
    case 'month':
      return num >= 1 && num <= 12;
    case 'weekday':
      return num >= 0 && num <= 6;
    default:
      return false;
  }
}

