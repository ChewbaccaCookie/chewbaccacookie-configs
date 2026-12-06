# 🍪 ChewbaccaCookie Prettier Config

[![npm version][npm-badge]][npm-package] ![Published Node.js requirement][node-badge]

Shared formatting for JavaScript, TypeScript, JSON, CSS, Markdown, and more. It also sorts JSON keys and Tailwind CSS classes.

## Quick start

Check the [package manifest][manifest] for supported Node.js and Prettier versions.

```sh
npm install --save-dev @chewbaccacookie/prettier-config
```

npm installs Prettier from the package's peer dependency range.

Create a `.prettierrc` file in your project root.

```json
"@chewbaccacookie/prettier-config"
```

```sh
npx prettier --check .  # Check formatting
npx prettier --write .  # Format files
```

Add generated files to `.prettierignore` to exclude them from both commands.

## What Prettier formats

- **Code** uses a 140-column print width, four-space indentation, double quotes, and semicolons in JavaScript and TypeScript.
- **YAML** uses two-space indentation, and **Markdown** prose wraps to the configured width.
- **JSON** object keys are sorted recursively. Array order is preserved.
- **Tailwind CSS** classes are sorted in markup, including HTML, JSX, and TSX.

```diff
-<div class="text-white p-4 flex">Hello</div>
+<div class="flex p-4 text-white">Hello</div>
```

[npm-badge]: https://img.shields.io/npm/v/@chewbaccacookie/prettier-config?style=flat-square&logo=npm
[npm-package]: https://www.npmjs.com/package/@chewbaccacookie/prettier-config
[node-badge]: https://img.shields.io/node/v/@chewbaccacookie/prettier-config?style=flat-square&logo=nodedotjs&logoColor=white
[manifest]: https://github.com/ChewbaccaCookie/chewbaccacookie-configs/blob/main/javascript/prettier/package.json
