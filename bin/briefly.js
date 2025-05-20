#!/usr/bin/env node
const fs = require('fs');
const Summarizer = require('../lib/summarizer');

const filePath = process.argv[2];
const count = parseInt(process.argv[3]) || 3;

if (!filePath) {
  console.log('Usage: briefly <file> [sentenceCount]');
  process.exit(1);
}

const text = fs.readFileSync(filePath, 'utf8');
const summary = Summarizer.summarize(text, count);

console.log('\n--- SUMMARY ---\n');
console.log(summary.join('. ') + '.');
