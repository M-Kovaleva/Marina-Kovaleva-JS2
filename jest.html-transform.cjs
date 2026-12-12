/**
 * Jest transformer for HTML templates.
 * Vite imports "./File.html?raw" as a string; this does the same in tests.
 */
module.exports = {
  process(sourceText) {
    return { code: `module.exports = ${JSON.stringify(sourceText)};` };
  },
};