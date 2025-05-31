
# Briefly

A lightweight extractive text summarizer for Node.js. 

## How it works
Briefly uses a frequency-based scoring algorithm to identify the most significant sentences in a document.

## Usage
```javascript
const Briefly = require('briefly');
const summary = Briefly.summarize(longText, 5);
```

## CLI
```bash
briefly article.txt 3
```
