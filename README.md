# Git Stats CLI

A beautiful command-line tool that displays comprehensive git repository statistics with visual charts and insights.

## Features

- 📊 Commit frequency visualization
- 👥 Contributor rankings and activity
- 📅 Timeline analysis (daily/weekly/monthly)
- 🔥 Hotspot detection (most changed files)
- 📈 Code churn metrics
- 🎨 Colorful terminal output with ASCII charts

## Installation

```bash
npm install -g git-stats-cli
```

Or clone and use directly:

```bash
git clone https://github.com/technicalanalysis00005-cell/git-stats-cli.git
cd git-stats-cli
npm install
node index.js
```

## Usage

Navigate to any git repository and run:

```bash
git-stats
```

### Options

```bash
git-stats --days 30        # Analyze last 30 days
git-stats --author "name"  # Filter by author
git-stats --format json    # Output as JSON
git-stats --top 10         # Show top 10 contributors
```

## Output Example

```
📊 Git Repository Statistics
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Repository: git-stats-cli
Branch: main
Total Commits: 247
Contributors: 8
Date Range: 2025-01-15 to 2026-06-08

🔥 Most Active Files:
  1. src/analyzer.js      (45 commits)
  2. README.md            (23 commits)
  3. package.json         (18 commits)

👥 Top Contributors:
  1. alice        (120 commits, 48.6%)
  2. bob          (67 commits, 27.1%)
  3. charlie      (35 commits, 14.2%)

📅 Commit Timeline (Last 7 Days):
Mon ████████░░ 24
Tue ██████░░░░ 18
Wed ████████████ 36
Thu ██████░░░░ 19
Fri ████░░░░░░ 12
Sat ██░░░░░░░░ 6
Sun ░░░░░░░░░░ 0
```

## Implementation

Built with:
- Node.js for core logic
- `simple-git` for git operations
- `cli-chart` for ASCII visualizations
- `chalk` for terminal colors

## License

MIT
