import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { parseNaturalLanguage } from '@/lib/cron/parser';
import cronstrue from 'cronstrue';

const ParseScheduleRequestSchema = z.object({
  schedule: z.string().min(1, 'Schedule is required'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request
    const validationResult = ParseScheduleRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { schedule } = validationResult.data;

    // Parse schedule (natural language or cron expression)
    const parseResult = parseNaturalLanguage(schedule);
    if (parseResult.error || !parseResult.cronExpression) {
      return NextResponse.json(
        { error: parseResult.error || 'Failed to parse schedule' },
        { status: 400 }
      );
    }

    const cronExpression = parseResult.cronExpression;

    // Convert cron expression to human-readable format
    let humanReadable: string;
    try {
      humanReadable = cronstrue.toString(cronExpression);
    } catch (error) {
      humanReadable = cronExpression;
    }

    return NextResponse.json({
      cronExpression,
      humanReadable,
    });
  } catch (error) {
    console.error('Error parsing schedule:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

