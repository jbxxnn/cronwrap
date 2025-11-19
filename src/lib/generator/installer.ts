/**
 * Generates a safe one-line crontab installer command
 */
export function generateInstaller(cronExpression: string, wrapperPath: string): string {
  // Escape the wrapper path for shell
  const escapedPath = wrapperPath.replace(/'/g, "'\\''");
  
  // Generate the cron line
  const cronLine = `${cronExpression} "${escapedPath}"`;
  
  // Generate safe installer command that:
  // 1. Reads existing crontab (or empty if none exists)
  // 2. Appends new line
  // 3. Writes back to crontab
  const installer = `(crontab -l 2>/dev/null; echo "${cronLine}") | crontab -`;
  
  return installer;
}

