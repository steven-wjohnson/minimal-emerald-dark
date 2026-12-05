# Changelog

## 1.1.0

- Changed the editor and UI backgrounds from a green-tinted charcoal to a cool, near-neutral charcoal. The color values themselves are unchanged.
- Removed all bold from syntax highlighting. Every token now uses the same font weight. Bold text in Markdown is still shown as bold.
- Function and method calls, including built-ins like `console.log` and `fetch`, are now white instead of blue. Function and method declarations stay blue.
- `this`, `super` and `self` are now white instead of emerald.
- CSS functions such as `rgb()`, `var()` and `calc()` are now white instead of blue.

## 1.0.0

- First release of Minimal Emerald Dark.
- Four syntax hues (emerald, blue, wheat, white) plus muted greys for comments and punctuation.
- Bold is used for control flow, types and literal constants. Italics are never used.
- Semantic highlighting support for TypeScript, JavaScript and Java.
- Tuned scopes for Java, JavaScript, TypeScript, JSX/TSX, Vue, HTML, CSS/SCSS/Less, JSON and Markdown.
- All bracket-pair colors are set to the same muted grey to avoid rainbow brackets.
