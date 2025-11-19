import { validateCronExpression } from './validator';

/**
 * Common natural language patterns mapped to cron expressions
 */
const NATURAL_LANGUAGE_PATTERNS: Record<string, string> = {
  // Minutes
  'every minute': '* * * * *',
  'every 1 minute': '* * * * *',
  'every 5 minutes': '*/5 * * * *',
  'every 10 minutes': '*/10 * * * *',
  'every 15 minutes': '*/15 * * * *',
  'every 30 minutes': '*/30 * * * *',
  
  // Hours
  'every hour': '0 * * * *',
  'every 1 hour': '0 * * * *',
  'every 2 hours': '0 */2 * * *',
  'every 3 hours': '0 */3 * * *',
  'every 6 hours': '0 */6 * * *',
  'every 12 hours': '0 */12 * * *',
  
  // Daily
  'daily': '0 0 * * *',
  'every day': '0 0 * * *',
  'daily at midnight': '0 0 * * *',
  'every day at midnight': '0 0 * * *',
  
  // Specific times
  'at midnight': '0 0 * * *',
  'at noon': '0 12 * * *',
  
  // Weekly
  'weekly': '0 0 * * 0',
  'every week': '0 0 * * 0',
  'every sunday': '0 0 * * 0',
  'every monday': '0 0 * * 1',
  'every tuesday': '0 0 * * 2',
  'every wednesday': '0 0 * * 3',
  'every thursday': '0 0 * * 4',
  'every friday': '0 0 * * 5',
  'every saturday': '0 0 * * 6',
  
  // Monthly
  'monthly': '0 0 1 * *',
  'every month': '0 0 1 * *',
  'first day of month': '0 0 1 * *',
};

/**
 * Time patterns for parsing "at X:XX" or "at X AM/PM"
 */
const TIME_PATTERNS = [
  /at\s+(\d{1,2}):(\d{2})\s*(am|pm)?/i,
  /at\s+(\d{1,2})\s*(am|pm)/i,
];

/**
 * Day of week mapping
 */
const DAYS_OF_WEEK: Record<string, number> = {
  'sunday': 0,
  'monday': 1,
  'tuesday': 2,
  'wednesday': 3,
  'thursday': 4,
  'friday': 5,
  'saturday': 6,
  'sun': 0,
  'mon': 1,
  'tue': 2,
  'wed': 3,
  'thu': 4,
  'fri': 5,
  'sat': 6,
};

/**
 * Converts natural language schedule to cron expression
 */
export function parseNaturalLanguage(input: string): { cronExpression: string; error?: string } {
  const normalized = input.toLowerCase().trim();
  
  // Check exact matches first
  if (NATURAL_LANGUAGE_PATTERNS[normalized]) {
    return { cronExpression: NATURAL_LANGUAGE_PATTERNS[normalized] };
  }
  
  // Handle "every X minutes"
  const everyMinutesMatch = normalized.match(/every\s+(\d+)\s+minutes?/i);
  if (everyMinutesMatch) {
    const minutes = parseInt(everyMinutesMatch[1], 10);
    if (minutes > 0 && minutes <= 59) {
      return { cronExpression: `*/${minutes} * * * *` };
    }
  }
  
  // Handle "every X hours"
  const everyHoursMatch = normalized.match(/every\s+(\d+)\s+hours?/i);
  if (everyHoursMatch) {
    const hours = parseInt(everyHoursMatch[1], 10);
    if (hours > 0 && hours <= 23) {
      return { cronExpression: `0 */${hours} * * *` };
    }
  }
  
  // Handle "daily at X:XX" or "every day at X:XX" (with colon)
  const dailyAtTimeMatch = normalized.match(/(daily|every\s+day)\s+at\s+(\d{1,2}):(\d{2})\s*(am|pm)?/i);
  if (dailyAtTimeMatch) {
    let hour = parseInt(dailyAtTimeMatch[2], 10);
    const minute = parseInt(dailyAtTimeMatch[3], 10);
    const period = dailyAtTimeMatch[4]?.toLowerCase();
    
    if (period === 'pm' && hour !== 12) hour += 12;
    if (period === 'am' && hour === 12) hour = 0;
    
    if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
      return { cronExpression: `${minute} ${hour} * * *` };
    }
  }
  
  // Handle "daily at X" or "every day at X" (without colon, just hour + am/pm)
  const dailyAtHourMatch = normalized.match(/(daily|every\s+day)\s+at\s+(\d{1,2})\s*(am|pm)/i);
  if (dailyAtHourMatch) {
    let hour = parseInt(dailyAtHourMatch[2], 10);
    const period = dailyAtHourMatch[3]?.toLowerCase();
    
    if (period === 'pm' && hour !== 12) hour += 12;
    if (period === 'am' && hour === 12) hour = 0;
    
    if (hour >= 0 && hour <= 23) {
      return { cronExpression: `0 ${hour} * * *` };
    }
  }
  
  // Handle "every [day] at [time]" (with colon)
  for (const [dayName, dayNum] of Object.entries(DAYS_OF_WEEK)) {
    const dayAtTimeMatch = normalized.match(new RegExp(`every\\s+${dayName}\\s+at\\s+(\\d{1,2}):(\\d{2})\\s*(am|pm)?`, 'i'));
    if (dayAtTimeMatch) {
      let hour = parseInt(dayAtTimeMatch[1], 10);
      const minute = parseInt(dayAtTimeMatch[2], 10);
      const period = dayAtTimeMatch[3]?.toLowerCase();
      
      if (period === 'pm' && hour !== 12) hour += 12;
      if (period === 'am' && hour === 12) hour = 0;
      
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        return { cronExpression: `${minute} ${hour} * * ${dayNum}` };
      }
    }
  }
  
  // Handle "every [day] at [hour]" (without colon, just hour + am/pm)
  for (const [dayName, dayNum] of Object.entries(DAYS_OF_WEEK)) {
    const dayAtHourMatch = normalized.match(new RegExp(`every\\s+${dayName}\\s+at\\s+(\\d{1,2})\\s*(am|pm)`, 'i'));
    if (dayAtHourMatch) {
      let hour = parseInt(dayAtHourMatch[1], 10);
      const period = dayAtHourMatch[2]?.toLowerCase();
      
      if (period === 'pm' && hour !== 12) hour += 12;
      if (period === 'am' && hour === 12) hour = 0;
      
      if (hour >= 0 && hour <= 23) {
        return { cronExpression: `0 ${hour} * * ${dayNum}` };
      }
    }
  }
  
  // If input is already a valid cron expression, return it
  if (validateCronExpression(normalized)) {
    return { cronExpression: normalized };
  }
  
  return {
    cronExpression: '',
    error: `Could not parse schedule: "${input}". Please use a cron expression (e.g., "0 5 * * *") or natural language (e.g., "every 5 minutes", "daily at 3am").`
  };
}

