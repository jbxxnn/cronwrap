import parser from 'cron-parser';

/**
 * Calculate the next N execution times from a cron expression
 */
export function getNextRuns(cronExpression: string, count: number = 5): Date[] {
  try {
    const interval = parser.parseExpression(cronExpression);
    const runs: Date[] = [];
    
    for (let i = 0; i < count; i++) {
      const nextRun = interval.next();
      runs.push(nextRun.toDate());
    }
    
    return runs;
  } catch (error) {
    console.error('Error calculating next runs:', error);
    return [];
  }
}

