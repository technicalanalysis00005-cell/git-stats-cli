#!/usr/bin/env node

const simpleGit = require('simple-git');
const chalk = require('chalk');
const { Command } = require('commander');
const path = require('path');

const program = new Command();

program
  .name('git-stats')
  .description('Display beautiful git repository statistics')
  .option('-d, --days <number>', 'analyze last N days', '90')
  .option('-a, --author <name>', 'filter by author')
  .option('-f, --format <type>', 'output format (terminal|json)', 'terminal')
  .option('-t, --top <number>', 'show top N contributors', '5')
  .parse(process.argv);

const options = program.opts();

async function analyzeRepo() {
  try {
    const git = simpleGit(process.cwd());
    
    // Check if we're in a git repo
    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      console.error(chalk.red('❌ Not a git repository'));
      process.exit(1);
    }

    // Get current branch
    const status = await git.status();
    const branch = status.current;

    // Get log with stats
    const since = `${options.days} days ago`;
    const logOptions = {
      '--all': null,
      '--since': since,
      '--pretty': 'format:%H|%an|%ae|%ad|%s',
      '--date': 'short',
      '--numstat': null
    };

    if (options.author) {
      logOptions['--author'] = options.author;
    }

    const log = await git.log(logOptions);
    const commits = log.all;

    // Analyze data
    const stats = {
      totalCommits: commits.length,
      contributors: {},
      files: {},
      dailyCommits: {},
      dateRange: {
        start: commits[commits.length - 1]?.date || 'N/A',
        end: commits[0]?.date || 'N/A'
      }
    };

    commits.forEach(commit => {
      // Count by author
      const author = commit.author_name;
      if (!stats.contributors[author]) {
        stats.contributors[author] = 0;
      }
      stats.contributors[author]++;

      // Count by date
      const date = commit.date;
      if (!stats.dailyCommits[date]) {
        stats.dailyCommits[date] = 0;
      }
      stats.dailyCommits[date]++;
    });

    // Get most changed files
    const diffSummary = await git.diffSummary(['--stat', `--since="${since}"`]);
    
    if (options.format === 'json') {
      console.log(JSON.stringify(stats, null, 2));
      return;
    }

    // Display terminal output
    console.log(chalk.bold.cyan('\n📊 Git Repository Statistics'));
    console.log(chalk.cyan('━'.repeat(60)));
    console.log('');
    console.log(chalk.gray('Repository:'), path.basename(process.cwd()));
    console.log(chalk.gray('Branch:'), chalk.yellow(branch));
    console.log(chalk.gray('Total Commits:'), chalk.green(stats.totalCommits));
    console.log(chalk.gray('Contributors:'), Object.keys(stats.contributors).length);
    console.log(chalk.gray('Date Range:'), `${stats.dateRange.start} to ${stats.dateRange.end}`);
    console.log('');

    // Top contributors
    const topContributors = Object.entries(stats.contributors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, parseInt(options.top));

    console.log(chalk.bold.yellow('👥 Top Contributors:'));
    topContributors.forEach(([name, count], idx) => {
      const percentage = ((count / stats.totalCommits) * 100).toFixed(1);
      const bar = '█'.repeat(Math.floor(percentage / 5));
      console.log(chalk.gray(`  ${idx + 1}.`), chalk.white(name.padEnd(20)), 
                  chalk.green(`${count} commits`), 
                  chalk.gray(`(${percentage}%)`),
                  chalk.blue(bar));
    });

    console.log('');

    // Daily activity (last 7 days)
    const last7Days = Object.entries(stats.dailyCommits)
      .slice(-7)
      .sort((a, b) => a[0].localeCompare(b[0]));

    if (last7Days.length > 0) {
      console.log(chalk.bold.magenta('📅 Recent Activity:'));
      const maxCommits = Math.max(...last7Days.map(d => d[1]));
      last7Days.forEach(([date, count]) => {
        const bar = '█'.repeat(Math.floor((count / maxCommits) * 30));
        const emptyBar = '░'.repeat(30 - bar.length);
        console.log(chalk.gray(`  ${date}`), chalk.green(bar) + chalk.gray(emptyBar), chalk.white(count));
      });
    }

    console.log('');

  } catch (error) {
    console.error(chalk.red('Error:'), error.message);
    process.exit(1);
  }
}

analyzeRepo();
