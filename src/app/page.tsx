'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { HybridSchedulePicker } from '@/components/HybridSchedulePicker';
import { CommandInput } from '@/components/CommandInput';
import { WorkingDirInput } from '@/components/WorkingDirInput';
import { LogPathInput } from '@/components/LogPathInput';
import { NextRuns } from '@/components/NextRuns';
import { CopyButton } from '@/components/CopyButton';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { InstructionCard } from '@/components/InstructionCard';
import { Card } from '@/components/ui/Card';
import { Tabs, TabList, Tab, TabPanel } from '@/components/ui/Tabs';
import { GenerateResponse } from '@/types';
import { InfoTooltip } from '@/components/ui/InfoTooltip';

export default function Home() {
  const [schedule, setSchedule] = useState('');
  const [command, setCommand] = useState('');
  const [workingDirectory, setWorkingDirectory] = useState('');
  const [logPath, setLogPath] = useState('/var/log/cron-job.log');
  const [webhookUrl, setWebhookUrl] = useState('');
  
  const [cronExpression, setCronExpression] = useState('');
  const [wrapperScript, setWrapperScript] = useState('');
  const [installerCommand, setInstallerCommand] = useState('');
  const [nextRuns, setNextRuns] = useState<Date[]>([]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scheduleError, setScheduleError] = useState<string | undefined>();

  const generateWrapper = useCallback(async () => {
    if (!schedule || !command || !workingDirectory) {
      setError('Please fill in all required fields');
      return;
    }

    const finalLogPath = logPath || '/var/log/cron-job.log';

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          schedule,
          command,
          workingDirectory,
          logPath: finalLogPath,
          webhookUrl: webhookUrl || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate wrapper');
      }

      const data: GenerateResponse = await response.json();
      setCronExpression(data.cronExpression);
      setWrapperScript(data.wrapperScript);
      setInstallerCommand(data.installerCommand);
      setNextRuns(data.nextRuns.map(date => new Date(date)));
      setScheduleError(undefined);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      if (errorMessage.includes('parse schedule')) {
        setScheduleError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  }, [schedule, command, workingDirectory, logPath, webhookUrl]);

  useEffect(() => {
    if (!schedule || !command || !workingDirectory) {
      setCronExpression('');
      setWrapperScript('');
      setInstallerCommand('');
      setNextRuns([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      generateWrapper();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [schedule, command, workingDirectory, logPath, webhookUrl, generateWrapper]);

  const hasRequiredFields = schedule && command && workingDirectory;

  return (
    <main className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-3 tracking-tight" style={{ color: 'var(--foreground)' }}>
            CronWrap
          </h1>
          <p className="text-xl mb-2 font-medium" style={{ color: 'var(--muted-foreground)' }}>
            Don&apos;t just schedule it. Ensure it runs.
          </p>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Generate robust shell wrapper scripts for your cron jobs
          </p>
        </div>

        {/* Quick Start Instructions */}
        {/* {!hasRequiredFields && (
          <InstructionCard
            title="How to Use CronWrap"
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            steps={[
              "Enter your schedule (natural language or cron expression)",
              "Specify the command you want to run",
              "Set the working directory (absolute path)",
              "Optionally customize the log path",
              "Copy the generated wrapper script",
              "Save the script and use the installer command"
            ]}
          />
        )} */}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Schedule Picker */}
            <Card className="rounded-2xl">
                <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold">Step 1: Schedule</h2> <InfoTooltip content="Enter when you want the job to run. You can use natural language like 'Every Tuesday at 3pm' or a cron expression like '0 15 * * 2'." />
                </div>
              <HybridSchedulePicker
                value={schedule}
                onChange={setSchedule}
                error={scheduleError}
              />
            </Card>

            {/* Job Configuration */}
            <Card className="rounded-2xl">
                <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold">Step 2: Job Configuration</h2> <InfoTooltip content="Fill in the details about what command to run, where to run it, and where to save logs. All fields except Log Path are required." />
                </div>
              <div className="space-y-5">
                <CommandInput
                  value={command}
                  onChange={setCommand}
                />
                
                <WorkingDirInput
                  value={workingDirectory}
                  onChange={setWorkingDirectory}
                />
                
                <LogPathInput
                  value={logPath}
                  onChange={setLogPath}
                />

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Webhook URL <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://hooks.slack.com/services/..."
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    className="w-full text-sm px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors bg-white"
                  />
                  <p className="mt-1.5 text-xs text-gray-500">
                    Receive notifications when the job fails. The wrapper script will send a POST request to this URL if the command exits with a non-zero status.
                  </p>
                </div>
              </div>
            </Card>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 rounded-lg p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Preview & Output */}
          <div className="lg:col-span-2 space-y-6">
            {/* Next Runs Validator - Always Visible */}
            <Card className="rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Next 5 Runs</h2>
                <InfoTooltip content="These are the next 5 times your cron job will execute. Verify these dates to ensure your schedule is correct before installing." />
              </div>
              {nextRuns.length > 0 ? (
                <>
                  <NextRuns nextRuns={nextRuns} />
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-800">
                      <strong className="font-semibold">Verify:</strong> Check these dates to ensure your schedule is correct 
                      before installing the cron job.
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-500">Enter a schedule to see the next run times</p>
                </div>
              )}
            </Card>

            {/* Output Tabs - Always Visible */}
            <Card className="rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Step 3: Copy & Install</h2>
                <InfoTooltip content="Copy the wrapper script, save it to a file, then use the installer command to add it to your crontab." />
              </div>

              {/* Loading State */}
              {isLoading && hasRequiredFields && (
                <LoadingSpinner text="Preparing your wrapper script..." />
              )}

              {/* Output Tabs */}
              {!isLoading && (
                <Tabs defaultTab="script">
                  <TabList>
                    <Tab value="script">The Script</Tab>
                    <Tab value="installer">The Installer</Tab>
                  </TabList>

                  <TabPanel value="script">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">
                            Generated Wrapper Script
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Copy this script and save it to a file (e.g., /home/user/my-cron-job.sh)
                          </p>
                        </div>
                        {wrapperScript && (
                          <CopyButton
                            text={wrapperScript}
                            label="Copy Script"
                            variant="primary"
                          />
                        )}
                      </div>
                      {wrapperScript ? (
                        <>
                          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 overflow-x-auto">
                            <pre className="text-xs font-mono text-green-400 whitespace-pre-wrap break-words leading-relaxed">
                              {wrapperScript}
                            </pre>
                          </div>
                          <InstructionCard
                            title="How to use the wrapper script"
                            steps={[
                              "Copy the script above",
                              "Save it to a file: echo 'PASTE_SCRIPT_HERE' > /path/to/script.sh",
                              "Make it executable: chmod +x /path/to/script.sh",
                              "Test it manually first: /path/to/script.sh",
                              "Then use the installer command (see Installer tab) to add it to crontab"
                            ]}
                          />
                        </>
                      ) : (
                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <p className="text-sm text-gray-500">Fill in all required fields to generate the wrapper script</p>
                        </div>
                      )}
                    </div>
                  </TabPanel>

                  <TabPanel value="installer">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">
                            One-Line Installer
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Run this command in your terminal to add the job to your crontab
                          </p>
                        </div>
                        {installerCommand && (
                          <CopyButton
                            text={installerCommand}
                            label="Copy Command"
                            variant="primary"
                          />
                        )}
                      </div>
                      {installerCommand ? (
                        <>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <code className="text-xs font-mono text-gray-800 break-all">
                              {installerCommand}
                            </code>
                          </div>
                          <InstructionCard
                            title="Installation steps"
                            steps={[
                              "First, save the wrapper script to a file (see Script tab)",
                              "Update the installer command above with the actual script path",
                              "Copy the installer command",
                              "Paste and run it in your terminal",
                              "Verify it was added: crontab -l"
                            ]}
                          />
                          <div className="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-3">
                            <p className="text-xs text-blue-800">
                              <strong className="font-semibold">Safety:</strong> This command safely appends the job to your existing crontab 
                              without deleting anything. It uses <code className="bg-blue-100 px-1 rounded">crontab -l</code> to read existing jobs 
                              and appends the new one.
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                          </div>
                          <p className="text-sm text-gray-500">Fill in all required fields to generate the installer command</p>
                        </div>
                      )}
                    </div>
                  </TabPanel>
                </Tabs>
              )}
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400">
            Generated scripts include error handling, logging, and environment setup.
          </p>
        </div>
      </div>
    </main>
  );
}
