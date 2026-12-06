# 🍪 ChewbaccaCookie-Configs 🍪

This repository contains reusable configurations for Renovate, Prettier, ESLint, and golangci-lint.

## 📦 Configs / Packages

- **Renovate**
- **Prettier**
- **Eslint**
    - Base (Javascript and Typescript)
    - React (Javascript and Typescript)
- **golangci-lint** for Go

## 📲 Installation

### Prettier

The Prettier configuration requires Node.js 24 or newer.

Install the Prettier configuration package by running:

```bash
npm i -D @chewbaccacookie/prettier-config
```

Then, create a `.prettierrc` file in your project root with the following entry:

```json
"@chewbaccacookie/prettier-config"
```

### Eslint

The ESLint configuration requires Node.js 24 or newer, ESLint 10.4 or newer within the 10.x series, and TypeScript 4.8.4 through 6.0.

For npm installs, add this override to your root `package.json` while `eslint-plugin-react` still declares an ESLint 9 peer dependency:

```json
{
    "overrides": {
        "eslint-plugin-react": {
            "eslint": "$eslint"
        }
    }
}
```

Install the necessary packages:

```bash
npm install -D 'eslint@^10.4.0' prettier @chewbaccacookie/eslint-config @chewbaccacookie/prettier-config@1.3
```

Create `eslint.config.js` in your project root and add the appropriate configuration:

```javascript
// Base configuration for javascript
import config from "@chewbaccacookie/eslint-config";

export default [...config];

// Base configuration for typescript
import config from "@chewbaccacookie/eslint-config/typescript";

export default [...config];

// For React projects
import config from "@chewbaccacookie/eslint-config/react";

export default [...config];

// For React projects with Typescript
import config from "@chewbaccacookie/eslint-config/react-typescript";

export default [...config];
```

### Renovate

You can reuse the Renovate configuration file by adding the following to your `renovate.json` file:

```json
{
    "$schema": "https://docs.renovatebot.com/renovate-schema.json",
    "extends": ["github>ChewbaccaCookie/chewbaccacookie-configs:renovate-config"]
}
```

### golangci-lint

Copy [the Go template](go/.golangci.yml) to the directory containing your `go.mod`. With golangci-lint v2 installed, run `golangci-lint run`
in that directory. Run `golangci-lint fmt` to apply `gofmt`.

### Knip

Run `npm run knip` from the repository root to check for unused and undeclared npm dependencies across the workspaces. Knip reads its
settings from [knip.json](knip.json) and runs as part of `npm run check` locally and in CI.

## 📂 Examples

In the `examples` directory, you can find Javascript and Typescript examples for Eslint and React.

## 🙌 Contributing

Contributions are welcome! If you have a configuration file you'd like to add, please feel free to make a pull request.

Run `mise install node` to install Node.js 24, the version used by CI.

CI checks pull requests for newly introduced high or critical dependency advisories and scans Git history for secrets with Gitleaks.
`npm ci` rejects unreviewed dependency install scripts. Use `npm install-scripts ls` to see which scripts need review. After the
`dependency-review` check has run on a pull request, select it as a required check in the default branch ruleset.

To scan staged changes before every commit, run these commands once per clone. The hook uses the Gitleaks version pinned in `mise.toml`.

```sh
mise install gitleaks
git config --local core.hooksPath .githooks
```

### npm releases

Configure each package's npm Trusted Publisher for `ChewbaccaCookie/chewbaccacookie-configs`, workflow `npm-release.yml`, and environment
`npm-release`. Grant permission to stage only. Once configured, run **Stage npm release** from `main`, then review and approve the staged
package on npm.

## 📃 License

This project is licensed under the MIT License.

## 📧 Contact

If you have any questions or run into any issues, please open an issue in this repository.

Happy coding! 🚀
