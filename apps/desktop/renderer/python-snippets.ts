import * as monaco from 'monaco-editor';

const snippets: [string, string][] = [
 ['def', 'def ${1:name}(${2}):\n    ${0:pass}'],
 ['for', 'for ${1:i} in range(${2:10}):\n    ${0:pass}'],
 ['if', 'if ${1:condition}:\n    ${0:pass}'],
 ['while', 'while ${1:condition}:\n    ${0:pass}'],
 ['print', 'print(${0:value})'],
];

export function registerPythonSnippets() {
 return monaco.languages.registerCompletionItemProvider('python', {
  provideCompletionItems(model, position) {
   const word = model.getWordUntilPosition(position);
   const range = new monaco.Range(position.lineNumber, word.startColumn, position.lineNumber, word.endColumn);
   return {suggestions: snippets.map(([label, insertText]) => ({
    label, insertText, range,
    kind: monaco.languages.CompletionItemKind.Snippet,
    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
   }))};
  },
 });
}
