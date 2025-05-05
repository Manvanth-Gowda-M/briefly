
const stopwords = require('./stopwords');

class FrequencyEngine {
  static calculate(tokens) {
    const freqMap = {};
    tokens.forEach(word => {
      if (!stopwords.has(word)) {
        freqMap[word] = (freqMap[word] || 0) + 1;
      }
    });
    return freqMap;
  }
}

module.exports = FrequencyEngine;
