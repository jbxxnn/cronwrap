# CronWrap

**Don't just schedule it. Ensure it runs.**

CronWrap is a workflow simplifier for developers and sysadmins. While other tools help you figure out *when* a cron job runs, **CronWrap** generates the robust shell code to ensure it *actually executes* correctly.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cronwrap
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

1. **Enter your schedule** - Use natural language (e.g., "Every 5 minutes") or a cron expression (e.g., "0 5 * * *")
2. **Enter your command** - The command you want to run (e.g., `python backup.py`)
3. **Set working directory** - Absolute path where the command should run
4. **Set log path** - Where to store the logs
5. **Copy the generated script** - Use the copy button to get your wrapper script
6. **Install to crontab** - Use the generated installer command (or manually add to crontab)

## 🛠 Development

### Project Structure

```
src/
├── app/              # Next.js app router
│   ├── api/          # API routes
│   ├── page.tsx      # Main page
│   └── layout.tsx    # Root layout
├── components/       # React components
│   ├── ui/           # Reusable UI components
│   └── ...           # Feature components
└── lib/              # Core logic
    ├── cron/         # Cron parsing and validation
    ├── generator/    # Script generation
    └── utils/        # Utilities
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Features

- ✅ Natural language schedule parsing
- ✅ Robust bash wrapper generation
- ✅ Automatic logging setup
- ✅ Environment variable handling
- ✅ One-line crontab installer
- ✅ Next run times visualization
- ✅ Live preview

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

> **Note:** This is Phase 1 (Web MVP). CLI and additional features coming in future phases.

# cronwrap
