🏁 Phase 1: The "Better Generator" (Web MVP)
Goal: Build a web-based utility superior to Crontab.guru by focusing on script generation, not just timing.

Core Logic

[ ] Natural Language Parsing: Integrate cronstrue to convert "Every 5 minutes" to */5 * * * *.

[ ] The "Wrapper" Engine: Build the logic to generate the Bash boilerplate:

[ ] Absolute Path injection (cd /project/dir).

[ ] Environment Variable export/injection.

[ ] Standard stdout and stderr redirection logic.

[ ] One-Line Installer: Generate the (crontab -l ... | crontab -) command for safe installation.

UI / UX

[ ] Smart Inputs: Fields for "Command", "Working Directory", and "Log Path".

[ ] Live Preview: Real-time split-screen showing the raw Cron vs. the Wrapper Script.

[ ] Next Run Visualizer: Display the next 5 run dates to verify schedule logic.

🛠 Phase 2: The CLI (Developer Adoption)
Goal: Move from a browser tool to a terminal utility that lives in the developer's workflow.

The cronwrap CLI

[ ] Auto-Discovery: Running cronwrap create inside a folder automatically detects:

[ ] Current Working Directory (pwd).

[ ] Node/Python/Ruby executable paths (which node).

[ ] Interactive Mode: A "Wizard" style CLI prompt (using inquirer.js).

"How often should this run?"

"Where should logs go?"

[ ] Dry Run: A command cronwrap test that executes the generated wrapper immediately to verify permissions and paths before scheduling.

[ ] Management:

cronwrap list: Shows all active jobs with their human-readable schedules.

cronwrap remove: Safely removes a specific job by ID.


Shutterstock
📚 Phase 3: The "Recipe" Library
Goal: Capture specific use-cases to reduce friction for common tasks.

[ ] Database Recipes: One-click templates for:

pg_dump (Postgres Backup).

mysqldump (MySQL Backup).

Redis persistence.

[ ] Framework Recipes: Auto-configuration for:

Laravel (php artisan schedule:run).

Django (python manage.py runcrons).

Node (npm run ...).

[ ] Community Snippets: Allow users to submit/share verified robust cron patterns.

🚨 Phase 4: Monitoring & Health (The SaaS Pivot)
Goal: Provide value after the script is written.

[ ] Webhook Integration: Add a UI checkbox to "Alert on Failure".

Generates a curl command inside the wrapper script that hits a Slack/Discord webhook if exit code != 0.

[ ] "Dead Man's Switch" (Heartbeat):

Provide a unique URL (e.g., api.cronwrap.com/ping/{id}).

If the URL is not hit by the expected time, send an email alert to the user.

[ ] Log Parsing: (Long term) Optional cloud upload of local logs for error analysis.

🧪 Research & Future Ideas (Icebox)
[ ] Docker Support: Generate a wrapper that spins up a Docker container just to run the task, then kills it.

[ ] Systemd Generator: Option to export as a systemd timer unit (for advanced Linux users) instead of a Cron job.

[ ] Windows Task Scheduler: Export .xml for import into Windows Task Scheduler.

🤝 Contributing

We prioritize features that prevent silent failures. If you have an idea that makes cron jobs more robust, please open an Issue.