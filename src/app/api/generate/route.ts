import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { parseNaturalLanguage } from '@/lib/cron/parser';
import { generateWrapper } from '@/lib/generator/wrapper';
import { generateInstaller } from '@/lib/generator/installer';
import { getNextRuns } from '@/lib/cron/nextRuns';

const GenerateRequestSchema = z.object({
  command: z.string().min(1, 'Command is required'),
  workingDirectory: z.string().min(1, 'Working directory is required'),
  logPath: z.string().optional().default('/var/log/cron-job.log'),
  schedule: z.string().min(1, 'Schedule is required'),
  webhookUrl: z.string().url().optional().or(z.literal('')),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request
    const validationResult = GenerateRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { command, workingDirectory, logPath, schedule, webhookUrl } = validationResult.data;

    // Use default log path if not provided
    const finalLogPath = logPath || '/var/log/cron-job.log';

    // Parse schedule (natural language or cron expression)
    const parseResult = parseNaturalLanguage(schedule);
    if (parseResult.error || !parseResult.cronExpression) {
      return NextResponse.json(
        { error: parseResult.error || 'Failed to parse schedule' },
        { status: 400 }
      );
    }

    const cronExpression = parseResult.cronExpression;

    // Generate wrapper script
    const wrapperScript = generateWrapper({
      command,
      workingDirectory,
      logPath: finalLogPath,
      cronExpression,
      webhookUrl: webhookUrl || undefined,
    });

    // Generate installer command (using a temporary path - in production, user would save the script first)
    const tempWrapperPath = '/tmp/cronwrap-script.sh';
    const installerCommand = generateInstaller(cronExpression, tempWrapperPath);

    // Calculate next runs
    const nextRuns = getNextRuns(cronExpression, 5);

    return NextResponse.json({
      cronExpression,
      wrapperScript,
      installerCommand,
      nextRuns: nextRuns.map(date => date.toISOString()),
    });
  } catch (error) {
    console.error('Error generating wrapper:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

