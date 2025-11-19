export interface WrapperConfig {
  command: string;
  workingDirectory: string;
  logPath: string;
  cronExpression: string;
  webhookUrl?: string;
}

export interface GenerateRequest {
  command: string;
  workingDirectory: string;
  logPath: string;
  schedule: string; // Natural language or cron expression
}

export interface GenerateResponse {
  cronExpression: string;
  wrapperScript: string;
  installerCommand: string;
  nextRuns: Date[];
}

export interface ParseScheduleRequest {
  schedule: string;
}

export interface ParseScheduleResponse {
  cronExpression: string;
  humanReadable: string;
}

