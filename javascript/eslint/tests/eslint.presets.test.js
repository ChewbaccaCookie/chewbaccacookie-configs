import { fileURLToPath } from "node:url";

import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

import javascriptConfig from "@chewbaccacookie/eslint-config";
import { defaultIgnoreConfig } from "@chewbaccacookie/eslint-config/defaults";
import reactConfig from "@chewbaccacookie/eslint-config/react";
import reactTypescriptConfig from "@chewbaccacookie/eslint-config/react-typescript";
import typescriptConfig from "@chewbaccacookie/eslint-config/typescript";

const cwd = fileURLToPath(new URL("../../../", import.meta.url));

function createESLint(config) {
    return new ESLint({
        cwd,
        overrideConfigFile: true,
        overrideConfig: [...config, { rules: { "prettier/prettier": "off" } }],
    });
}

async function lintMessages(eslint, filePath, code) {
    const [result] = await eslint.lintText(code, { filePath });
    expect(result.fatalErrorCount, JSON.stringify(result.messages)).toBe(0);
    return result.messages;
}

describe("TypeScript config", () => {
    const eslint = createESLint(typescriptConfig);
    // The type-aware rules resolve this file through the example's tsconfig.
    const filePath = "examples/express-server-typescript/index.ts";

    it.each([
        ["an unhandled promise", "Promise.resolve(42);\n", "@typescript-eslint/no-floating-promises", 1],
        ["an unused declaration", "const value: number = 42;\n", "@typescript-eslint/no-unused-vars", 2],
        [
            "unsorted imports",
            'import fs from "node:fs";\nimport assert from "node:assert";\nexport { assert, fs };\n',
            "simple-import-sort/imports",
            2,
        ],
    ])("reports %s", async (_description, code, ruleId, severity) => {
        expect(await lintMessages(eslint, filePath, code)).toContainEqual(expect.objectContaining({ ruleId, severity }));
    });

    it.each([
        ["an awaited promise", "export const run = async () => { await Promise.resolve(42); };\n"],
        ["an explicitly ignored promise", "void Promise.resolve(42);\n"],
        ["an explicit any type", "export const identity = (value: any): any => value;\n"],
    ])("accepts %s", async (_description, code) => {
        expect(await lintMessages(eslint, filePath, code)).toEqual([]);
    });
});

describe("React config", () => {
    const eslint = createESLint(reactConfig);
    const filePath = "examples/react-app-javascript/src/app.jsx";

    it.each([
        ["an undeclared JSX component", "export const App = () => <Unknown />;\n", "react/jsx-no-undef", 2],
        ["a function declaration for a component", "export function App() { return <div />; }\n", "react/function-component-definition", 2],
        [
            "a conditional hook call",
            'import { useState } from "react";\nexport const App = () => { if (document.hidden) { useState(0); } return <div />; };\n',
            "react-hooks/rules-of-hooks",
            2,
        ],
        [
            "a missing effect dependency",
            'import { useEffect } from "react";\nexport const App = () => { const { title } = document; useEffect(() => { document.title = title; }, []); return <div />; };\n',
            "react-hooks/exhaustive-deps",
            1,
        ],
        [
            "a non-component export",
            "export const helper = () => 1;\nexport const App = () => <div />;\n",
            "react-refresh/only-export-components",
            1,
        ],
    ])("reports %s", async (_description, code, ruleId, severity) => {
        expect(await lintMessages(eslint, filePath, code)).toContainEqual(expect.objectContaining({ ruleId, severity }));
    });

    it("accepts browser globals and a separately default-exported arrow component", async () => {
        const code = "const App = () => <div>{document.title}</div>;\nexport default App;\n";
        expect(await lintMessages(eslint, filePath, code)).toEqual([]);
    });

    it("counts a component referenced in JSX as used", async () => {
        const code = "const Child = () => <span />;\nexport const App = () => <Child />;\n";
        expect(await lintMessages(eslint, filePath, code)).toEqual([]);
    });

    it("reports JSX in a .js file through the React filename rule", async () => {
        const code = "export const App = () => <div />;\n";
        const messages = await lintMessages(eslint, "examples/react-app-javascript/src/sample.js", code);
        expect(messages).toEqual([expect.objectContaining({ ruleId: "react/jsx-filename-extension", severity: 2 })]);
    });
});

describe("React TypeScript config", () => {
    const eslint = createESLint(reactTypescriptConfig);
    const filePath = "examples/react-app-typescript/src/app.tsx";

    it.each([
        [
            "an unhandled promise",
            "export const App = () => { Promise.resolve(42); return <div />; };\n",
            "@typescript-eslint/no-floating-promises",
            1,
        ],
        [
            "a conditional generic hook call",
            'import { useState } from "react";\nexport const App = () => { if (document.hidden) { useState<number>(0); } return <div />; };\n',
            "react-hooks/rules-of-hooks",
            2,
        ],
        ["an undeclared JSX component", "export const App = () => <Unknown />;\n", "react/jsx-no-undef", 2],
    ])("reports %s", async (_description, code, ruleId, severity) => {
        expect(await lintMessages(eslint, filePath, code)).toContainEqual(expect.objectContaining({ ruleId, severity }));
    });

    it("accepts JSX, type annotations, browser globals, and a default-exported arrow component together", async () => {
        const code = "const App = () => { const title: string = document.title; return <div>{title}</div>; };\nexport default App;\n";
        expect(await lintMessages(eslint, filePath, code)).toEqual([]);
    });
});

describe.each([
    ["JavaScript", javascriptConfig],
    ["TypeScript", typescriptConfig],
    ["React", reactConfig],
    ["React TypeScript", reactTypescriptConfig],
    ["standalone defaults", [defaultIgnoreConfig]],
])("%s ignores", (_name, config) => {
    const eslint = createESLint(config);

    it.each(["dist/generated.js", "nested/coverage/report.js", "src/sample.test.js", "eslint.config.mjs"])(
        "ignores %s",
        async (filePath) => {
            expect(await eslint.isPathIgnored(filePath)).toBe(true);
        }
    );

    it("keeps ordinary source files eligible for linting", async () => {
        expect(await eslint.isPathIgnored("src/index.js")).toBe(false);
    });
});
