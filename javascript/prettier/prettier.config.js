export default {
    $schema: "http://json.schemastore.org/prettierrc",
    bracketSameLine: true,
    endOfLine: "auto",
    jsonRecursiveSort: true,
    plugins: ["prettier-plugin-sort-json", "prettier-plugin-tailwindcss"],
    printWidth: 140,
    semi: true,
    singleQuote: false,
    tabWidth: 4,
    trailingComma: "es5",
    useTabs: false,
    overrides: [
        {
            files: ["*.yaml", "*.yml"],
            options: {
                tabWidth: 2,
            },
        },
        {
            files: ["*.md"],
            options: {
                proseWrap: "always",
            },
        },
    ],
};
