# 🍪 ChewbaccaCookie ESLint Config

[![npm version][npm-badge]][npm-package] ![Published Node.js requirement][node-badge]

ESLint flat configs for JavaScript, TypeScript, and React. The presets sort imports, catch unused code, and check Prettier formatting.

## Quick start

Check the [package manifest][manifest] for supported Node.js, ESLint, and TypeScript versions.

> **npm compatibility.** Add this override to your project's root `package.json` before installing so `eslint-plugin-react` uses your
> project's ESLint dependency.

```json
{
    "overrides": {
        "eslint-plugin-react": {
            "eslint": "$eslint"
        }
    }
}
```

```sh
npm install --save-dev eslint@10 @chewbaccacookie/eslint-config @chewbaccacookie/prettier-config
```

npm resolves TypeScript and Prettier from the packages' peer dependency ranges.

Create `.prettierrc` in your project root to use the matching formatting rules when you run Prettier directly.

```json
"@chewbaccacookie/prettier-config"
```

Create an `eslint.config.mjs` file in your project root.

```js
import config from "@chewbaccacookie/eslint-config";

export default config;
```

```sh
npx eslint .        # Check your project
npx eslint . --fix  # Apply automatic fixes
```

## Presets

Use the import path that matches your project in `eslint.config.mjs`.

| Project               | Import path                                       |
| --------------------- | ------------------------------------------------- |
| JavaScript            | `@chewbaccacookie/eslint-config`                  |
| TypeScript            | `@chewbaccacookie/eslint-config/typescript`       |
| React with JavaScript | `@chewbaccacookie/eslint-config/react`            |
| React with TypeScript | `@chewbaccacookie/eslint-config/react-typescript` |

## What ESLint fixes

For example, `eslint --fix` removes the unused import and applies the shared quote and semicolon rules.

```diff
-import { readFile } from "node:fs/promises";
-export const greeting='Hello'
+export const greeting = "Hello";
```

[npm-badge]: https://img.shields.io/npm/v/@chewbaccacookie/eslint-config?style=flat-square&logo=npm
[npm-package]: https://www.npmjs.com/package/@chewbaccacookie/eslint-config
[node-badge]: https://img.shields.io/node/v/@chewbaccacookie/eslint-config?style=flat-square&logo=nodedotjs&logoColor=white
[manifest]: https://github.com/ChewbaccaCookie/chewbaccacookie-configs/blob/main/javascript/eslint/package.json
