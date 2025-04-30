
class Tokenizer {
  static tokenize(text) {
    return text.toLowerCase().match(/\w+/g) || [];
  }

  static getSentences(text) {
    return text.split(/[.!?]\s+/).filter(s => s.length > 5);
  }
}

module.exports = Tokenizer;
