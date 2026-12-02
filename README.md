# Minimal Emerald Dark

A calm dark theme for Visual Studio Code. It uses only a few colors, so you can read code without the visual noise many popular themes create.

Minimal Emerald Dark uses **four soft hues** and **bold text** to show what each piece of code is. It never uses italics. It is tuned for **Java, JavaScript, TypeScript, React (JSX/TSX), Vue, HTML and CSS**.

## Design principles

- **Few colors, each with one job.** Every syntax color stands for one kind of thing, the same way in every language.
- **Weight instead of more hues.** Bold separates related ideas that share a color. For example, a type and a function share blue, and a type is bold.
- **No italics.** Italic text is harder to read in most coding fonts, so this theme never uses it.
- **Balanced contrast.** All syntax colors sit within a narrow contrast band against the background (about 7.5:1 to 10:1), so no single color pulls your eye. Comments and punctuation are lower in contrast so they stay in the background.
- **Analogous palette.** Green, blue and yellow sit next to each other on the color wheel. All colors are slightly desaturated and similar in lightness, so the palette feels even. The background is a cool, near-neutral charcoal, so it stays out of the way and lets the syntax colors stand out.
- **No rainbow brackets.** VS Code's bracket-pair colorization is set to a single muted grey.

## Palette

| Role | Color | Style |
| --- | --- | --- |
| Background | `#1b1e23` cool charcoal | |
| Identifiers: variables, properties, parameters, attribute names | `#d3dbd5` soft white | regular |
| Declaration keywords: `const`, `class`, `public`, `static`, `=>` | `#74c69d` emerald | regular |
| Control flow: `if`, `return`, `for`, `try`, `import`, `export` | `#74c69d` emerald | **bold** |
| Markup tags: `<div>`, `<template>`, CSS element selectors | `#74c69d` emerald | regular |
| Functions and methods | `#8db4d9` soft blue | regular |
| Types, classes, interfaces, components | `#8db4d9` soft blue | **bold** |
| Strings, numbers, CSS values | `#dccb8e` wheat | regular |
| `true`, `false`, `null`, enum members, static constants | `#dccb8e` wheat | **bold** |
| Operators and punctuation | `#929e98` grey | regular |
| Comments | `#6f7f77` dim grey | regular |
| Errors and invalid code | `#e0907f` soft coral | regular |

### How to read it

- **Emerald** means *language structure*: keywords and markup tags. Bold emerald marks code that changes control flow, so branches and exits are easy to spot.
- **Blue** means *named behavior and shape*: functions are regular, types are bold.
- **Wheat** means *literal data*: strings and numbers are regular, fixed constants are bold.
- **White** means *your own names*: variables, properties and parameters.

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
