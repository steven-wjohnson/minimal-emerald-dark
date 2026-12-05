# Minimal Emerald Dark

A calm dark theme for Visual Studio Code. It uses only a few colors, so you can read code without the visual noise many popular themes create.

Minimal Emerald Dark uses **four soft hues** to show what each piece of code is. All code uses one font weight, with no bold and no italics. It is tuned for **Java, JavaScript, TypeScript, React (JSX/TSX), Vue, HTML and CSS**.

## Design principles

- **Few colors, each with one job.** Every syntax color stands for one kind of thing, the same way in every language.
- **Color where it helps most.** Color goes on what you scan for: keywords, declarations, types and literals. Code you mostly read past, like function calls and `this`, stays in the base white. This keeps verbose, explicitly typed languages such as Java calm.
- **One font weight, no italics.** Every token uses the same regular weight, so nothing jumps out just because of its style. Italic text is harder to read in most coding fonts, so this theme never uses it.
- **Balanced contrast.** All syntax colors sit within a narrow contrast band against the background (about 7.5:1 to 10:1), so no single color pulls your eye. Comments and punctuation are lower in contrast so they stay in the background.
- **Analogous palette.** Green, blue and yellow sit next to each other on the color wheel. All colors are slightly desaturated and similar in lightness, so the palette feels even. The background is a cool, near-neutral charcoal, so it stays out of the way and lets the syntax colors stand out.
- **No rainbow brackets.** VS Code's bracket-pair colorization is set to a single muted grey.

## Palette

| Role | Color |
| --- | --- |
| Background | `#1b1e23` cool charcoal |
| Identifiers: variables, properties, parameters, attribute names | `#d3dbd5` soft white |
| Function and method calls, built-in functions, `this` / `super` / `self`, CSS functions | `#d3dbd5` soft white |
| Keywords: `const`, `class`, `public`, `if`, `return`, `import`, `=>` | `#74c69d` emerald |
| Markup tags: `<div>`, `<template>`, CSS element selectors | `#74c69d` emerald |
| Function and method declarations | `#8db4d9` soft blue |
| Types, classes, interfaces, components, CSS class and id selectors | `#8db4d9` soft blue |
| Strings, numbers, CSS values | `#dccb8e` wheat |
| `true`, `false`, `null`, enum members, static constants | `#dccb8e` wheat |
| Operators and punctuation | `#929e98` grey |
| Comments | `#6f7f77` dim grey |
| Errors and invalid code | `#e0907f` soft coral |

### How to read it

- **Emerald** means *language structure*: keywords and markup tags.
- **Blue** means *where things are defined*: the names of functions and methods where they are declared, and types.
- **Wheat** means *literal data*: strings, numbers and fixed constants.
- **White** means *everything else you read*: variables, properties, parameters and function calls.

## Installation

1. Open the **Extensions** view (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **Minimal Emerald Dark** and click **Install**.
3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Preferences: Color Theme**, and choose **Minimal Emerald Dark**.

## Recommended settings

The theme works without any extra settings. These are optional:

```jsonc
{
  "editor.semanticHighlighting.enabled": true,
  "editor.fontFamily": "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.6,
  "editor.guides.bracketPairs": "active",
  "editor.renderWhitespace": "none"
}
```

## Feedback

Please report problems or send suggestions on [GitHub](https://github.com/steven-wjohnson/minimal-emerald-dark/issues). When a token looks wrong, run **Developer: Inspect Editor Tokens and Scopes** on it. Include the scope it shows in your report.

## License

[MIT](LICENSE)
