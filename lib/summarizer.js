
const Tokenizer = require('./tokenizer');
const FrequencyEngine = require('./frequency');

class Summarizer {
  static summarize(text, sentenceCount = 3) {
    const sentences = Tokenizer.getSentences(text);
    const tokens = Tokenizer.tokenize(text);
    const freqMap = FrequencyEngine.calculate(tokens);

    const scoredSentences = sentences.map(sentence => {
      const sentenceTokens = Tokenizer.tokenize(sentence);
      let score = 0;
      sentenceTokens.forEach(word => {
        if (freqMap[word]) score += freqMap[word];
      });
      return { sentence, score: score / (sentenceTokens.length || 1) };
    });

    return scoredSentences
      .sort((a, b) => b.score - a.score)
      .slice(0, sentenceCount)
      .map(s => s.sentence);
  }
}

module.exports = Summarizer;
