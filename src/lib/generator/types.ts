export interface WrapperConfig {
  command: string;
  workingDirectory: string;
  logPath: string;
  cronExpression: string;
  webhookUrl?: string;
}

