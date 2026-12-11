# `@d2lang/docusaurus-theme-d2`

Render [D2](https://d2lang.com) diagrams in your [Docusaurus](https://docusaurus.io) site. Write a ```` ```d2 ```` code block in Markdown or MDX and it shows up as an SVG diagram.

Diagrams are rendered in the browser with [D2.js](https://www.npmjs.com/package/@d2lang/d2), the official WebAssembly build of D2. D2.js is loaded lazily, only on pages that contain a diagram, and diagrams follow the site's light and dark color mode.

This theme works like [`@docusaurus/theme-mermaid`](https://docusaurus.io/docs/markdown-features/diagrams).

## Installation

```bash
npm install @d2lang/docusaurus-theme-d2
# or
yarn add @d2lang/docusaurus-theme-d2
# or
pnpm add @d2lang/docusaurus-theme-d2
```

Requires Docusaurus 3 and the classic theme (`@docusaurus/preset-classic` or `@docusaurus/theme-classic`).

## Configuration

Add the theme to `docusaurus.config.js`:

```js
export default {
  themes: ['@d2lang/docusaurus-theme-d2'],
  themeConfig: {
    // Optional, these are the defaults
    d2: {
      theme: 0,
      darkTheme: 200,
      sketch: false,
    },
  },
};
```

## Usage

````md
```d2
client -> api: request
api -> db: query
db -> api: rows
api -> client: response
```
````

You can also use the component directly in MDX:

```mdx
import D2 from '@theme/D2';

<D2 value={`x -> y: hello`} />
```

## Options

All options live under `themeConfig.d2` and are optional.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` | `number` | `0` (Neutral Default) | D2 theme ID used in light mode. |
| `darkTheme` | `number` | `200` (Dark Mauve) | D2 theme ID used in dark mode. |
| `sketch` | `boolean` | `false` | Render diagrams in D2's hand-drawn sketch style. |

See the [D2 themes](https://d2lang.com/tour/themes) page for the list of theme IDs. Diagrams re-render when the reader switches the site's color mode.

Settings written in the diagram itself, such as `vars: { d2-config: { ... } }`, still apply.

## Styling

Each diagram is wrapped in a `div` with the stable class name `docusaurus-d2-container`, so you can target it from your custom CSS:

```css
.docusaurus-d2-container svg {
  max-height: 600px;
}
```

## Content Security Policy

D2.js runs in a web worker created from a `blob:` URL and compiles WebAssembly. If your site sets a Content Security Policy, it needs to allow `worker-src blob:` and `'wasm-unsafe-eval'`.

## Using it with `@docusaurus/theme-live-codeblock`

Both themes wrap the `CodeBlock` component, and only the last one listed in `themes` takes effect. To use both, [swizzle](https://docusaurus.io/docs/swizzling) `CodeBlock` in wrap mode and pick the renderer yourself:

```jsx
// src/theme/CodeBlock/index.js
import React from 'react';
import CodeBlock from '@theme-original/CodeBlock';
import D2 from '@theme/D2';

export default function CodeBlockWrapper(props) {
  if (props.className?.split(' ').includes('language-d2')) {
    return <D2 value={props.children} />;
  }
  return <CodeBlock {...props} />;
}
```

List `@d2lang/docusaurus-theme-d2` before `@docusaurus/theme-live-codeblock` in `themes` in that case.

## Swizzling components

```bash
npx docusaurus swizzle @d2lang/docusaurus-theme-d2 [component name]
```

Components: `D2` (renders a diagram from its `value` prop) and `CodeBlock` (sends ```` ```d2 ```` blocks to `D2`). The client hooks are exported from `@d2lang/docusaurus-theme-d2/client`:

- `useD2RenderResult({text, options?})` returns the SVG string, or `null` while rendering.
- `useD2RenderOptions()` returns the render options for the current color mode.
- `useD2ThemeConfig()` returns the validated `themeConfig.d2`.

## License

MIT. D2.js (`@d2lang/d2`) is licensed under the Mozilla Public License 2.0.
