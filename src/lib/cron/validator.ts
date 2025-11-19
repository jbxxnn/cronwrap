/**
 * Validates cron expressions
 */

export function validateCronExpression(cron: string): boolean {
  // Basic cron expression format: minute hour day month weekday
  // Or: minute hour day month weekday command
  const cronPattern = /^(\*|([0-9]|[1-5][0-9])|\*\/([0-9]|[1-5][0-9])|([0-9]|[1-5][0-9])-([0-9]|[1-5][0-9])|([0-9]|[1-5][0-9])(,([0-9]|[1-5][0-9]))+)\s+(\*|([0-9]|1[0-9]|2[0-3])|\*\/([0-9]|1[0-9]|2[0-3])|([0-9]|1[0-9]|2[0-3])-([0-9]|1[0-9]|2[0-3])|([0-9]|1[0-9]|2[0-3])(,([0-9]|1[0-9]|2[0-3]))+)\s+(\*|([1-9]|[12][0-9]|3[01])|\*\/([1-9]|[12][0-9]|3[01])|([1-9]|[12][0-9]|3[01])-([1-9]|[12][0-9]|3[01])|([1-9]|[12][0-9]|3[01])(,([1-9]|[12][0-9]|3[01]))+)\s+(\*|([1-9]|1[0-2])|\*\/([1-9]|1[0-2])|([1-9]|1[0-2])-([1-9]|1[0-2])|([1-9]|1[0-2])(,([1-9]|1[0-2]))+)\s+(\*|([0-6])|\*\/([0-6])|([0-6])-([0-6])|([0-6])(,([0-6]))+)$/;
  
  // Split by spaces to check if it's a 5-field cron expression
  const parts = cron.trim().split(/\s+/);
  
  if (parts.length < 5) {
    return false;
  }
  
  // Take first 5 parts for validation
  const cronExpression = parts.slice(0, 5).join(' ');
  
  return cronPattern.test(cronExpression);
}

