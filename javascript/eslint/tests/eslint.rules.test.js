import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

import config from "@chewbaccacookie/eslint-config";

const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [...config, { rules: { "prettier/prettier": "off" } }],
});

async function lintText(code, filePath = "sample.js") {
    const [result] = await eslint.lintText(code, { filePath });
    expect(result.fatalErrorCount, JSON.stringify(result.messages)).toBe(0);
    return result;
}

describe("JavaScript config", () => {
    it("enforces double quotes and semicolons", async () => {
        const { messages } = await lintText("export const answer = 'yes'\n");
        expect(messages.map(({ ruleId }) => ruleId).sort()).toEqual(["quotes", "semi"]);
    });

    it.each([
        ["unused imports", 'import unused from "example";\n', "unused-imports/no-unused-imports", 2],
        ["unsorted imports", 'import z from "z";\nimport a from "a";\nexport { a, z };\n', "simple-import-sort/imports", 2],
        ["unsorted exports", 'export { z } from "z";\nexport { a } from "a";\n', "simple-import-sort/exports", 2],
        ["function declarations", "export function answer() { return 42; }\n", "prefer-arrow-functions/prefer-arrow-functions", 1],
        ["the Array constructor", "export const entries = new Array(5);\n", "unicorn/no-new-array", 2],
        ["undeclared identifiers", "export const answer = missingValue;\n", "no-undef", 2],
        ["browser globals", 'document.querySelector("#root");\n', "no-undef", 2],
        ["unapproved console calls", 'console.log("debug");\n', "no-console", 2],
    ])("reports %s", async (_description, code, ruleId, severity) => {
        const { messages } = await lintText(code);
        expect(messages).toContainEqual(expect.objectContaining({ ruleId, severity }));
    });

    it.each([
        ["sample.js", "export const mode = process.env.NODE_ENV;\n"],
        ["sample.mjs", "export const mode = process.env.NODE_ENV;\n"],
        ["sample.cjs", "module.exports = process.env.NODE_ENV;\n"],
    ])("accepts Node globals in %s", async (filePath, code) => {
        const { messages } = await lintText(code, filePath);
        expect(messages).toEqual([]);
    });

    it.each(["sample.js", "sample.mjs", "sample.cjs"])("enforces the shared rules in %s", async (filePath) => {
        const { messages } = await lintText('console.log("debug");\n', filePath);
        expect(messages).toEqual([expect.objectContaining({ ruleId: "no-console", severity: 2 })]);
    });

    it("allows intentionally unused parameters with an underscore", async () => {
        const { messages } = await lintText("export const handler = (_request, response) => response;\n");
        expect(messages).toEqual([]);
    });

    it("sorts imports, removes unused imports, and formats the result on autofix", async () => {
        const fixer = new ESLint({ overrideConfigFile: true, overrideConfig: config, fix: true });
        const source = "import z from 'z'\nimport unused from 'unused'\nimport a from 'a'\nexport const values=[a,z]\n";
        const [result] = await fixer.lintText(source, { filePath: "sample.js" });

        expect(result.messages).toEqual([]);
        expect(result.output).toBe('import a from "a";\nimport z from "z";\nexport const values = [a, z];\n');
    });

    it("reports formatting issues through the Prettier plugin", async () => {
        const formatter = new ESLint({ overrideConfigFile: true, overrideConfig: config });
        const [result] = await formatter.lintText("export const answer=42;\n", { filePath: "sample.js" });

        expect(result.messages).toEqual([expect.objectContaining({ ruleId: "prettier/prettier", severity: 2 })]);
    });
});
