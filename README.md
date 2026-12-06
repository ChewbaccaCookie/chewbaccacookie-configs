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

See the [Prettier package README](javascript/prettier/README.md) for installation and usage.

### ESLint

See the [ESLint package README](javascript/eslint/README.md) for installation and the available JavaScript, TypeScript, and React presets.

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

Run `mise install node` to install the Node.js version pinned in `mise.toml`.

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
