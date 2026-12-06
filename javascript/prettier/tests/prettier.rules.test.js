import { fileURLToPath } from "node:url";

import prettier from "prettier";
import { describe, expect, it } from "vitest";

async function format(input, filename = "sample.js") {
    const filepath = fileURLToPath(new URL(`../../../${filename}`, import.meta.url));
    const config = await prettier.resolveConfig(filepath);
    expect(config).not.toBeNull();
    return prettier.format(input, { ...config, filepath });
}

describe("Prettier config", () => {
    it("uses double quotes and semicolons in JavaScript", async () => {
        expect(await format("export const greeting='hello'\n")).toBe('export const greeting = "hello";\n');
    });

    it("formats TypeScript using the parser inferred from the file extension", async () => {
        const input = "export type Example={enabled:boolean; names:string[]};\n";
        expect(await format(input, "sample.ts")).toBe("export type Example = { enabled: boolean; names: string[] };\n");
    });

    it("indents JavaScript with four spaces", async () => {
        const input = "export function example(){\n\treturn 42\n}\n";
        expect(await format(input)).toBe("export function example() {\n    return 42;\n}\n");
    });

    it.each([
        ["LF", "\n"],
        ["CRLF", "\r\n"],
    ])("preserves %s line endings", async (_name, newline) => {
        const input = ["export const answer=42", "export const active=true", ""].join(newline);
        const expected = ["export const answer = 42;", "export const active = true;", ""].join(newline);

        expect(await format(input)).toBe(expected);
    });

    it("keeps statements between 80 and 140 columns on one line", async () => {
        const label = "a".repeat(90);
        const input = `export const label=String('${label}')\n`;

        expect(await format(input)).toBe(`export const label = String("${label}");\n`);
    });

    it("adds trailing commas to multiline objects at the configured width", async () => {
        const label = "a".repeat(115);
        const input = `export const entry={displayName:'${label}',status:'active'};\n`;

        expect(await format(input)).toBe(`export const entry = {\n    displayName: "${label}",\n    status: "active",\n};\n`);
    });

    it("omits trailing commas in multiline function calls", async () => {
        const first = "a".repeat(80);
        const second = "b".repeat(80);
        const input = `export const result=combine('${first}','${second}',);\n`;

        expect(await format(input)).toBe(`export const result = combine(\n    "${first}",\n    "${second}"\n);\n`);
    });

    it("places the closing JSX bracket on the same line as the last attribute", async () => {
        const title = "a".repeat(90);
        const label = "b".repeat(40);
        const input = `export const App=()=> <div title='${title}' aria-label='${label}'>Content</div>;\n`;

        const output = await format(input, "sample.jsx");
        expect(output).toContain(`        aria-label="${label}">\n        Content\n`);
    });

    it.each(["yaml", "yml"])("uses two-space indentation in .%s files", async (extension) => {
        const input = "outer:\n    inner:\n        value: true\n";
        expect(await format(input, `sample.${extension}`)).toBe("outer:\n  inner:\n    value: true\n");
    });

    it("wraps Markdown prose at the configured width", async () => {
        const words = Array(22).fill("markdown");
        const input = `${words.join(" ")}\n`;
        const expected = [words.slice(0, 15).join(" "), words.slice(15).join(" "), ""].join("\n");

        expect(await format(input, "sample.md")).toBe(expected);
    });
});

describe("Prettier plugins", () => {
    it("sorts JSON object keys recursively while preserving array order", async () => {
        const input = '{"z":[{"b":2,"a":1},"first"],"a":{"d":4,"c":3}}';
        const expected = '{ "a": { "c": 3, "d": 4 }, "z": [{ "a": 1, "b": 2 }, "first"] }\n';

        expect(await format(input, "sample.json")).toBe(expected);
    });

    it("sorts Tailwind classes in HTML while keeping unknown classes and removing duplicates", async () => {
        const input = "<div class='text-white custom-class p-4 flex p-4 bg-black hover:bg-white'></div>";
        const expected = '<div class="custom-class flex bg-black p-4 text-white hover:bg-white"></div>\n';

        expect(await format(input, "sample.html")).toBe(expected);
    });

    it.each(["jsx", "tsx"])("sorts Tailwind classes in .%s className attributes", async (extension) => {
        const input = "export const App=()=> <div className='text-white p-4 flex bg-black'/>;\n";
        const expected = 'export const App = () => <div className="flex bg-black p-4 text-white" />;\n';

        expect(await format(input, `sample.${extension}`)).toBe(expected);
    });

    it.each([
        ["sample.json", '{"z":{"b":1,"a":2},"a":true}'],
        ["sample.html", '<div class="text-white p-4 flex">Hello</div>'],
    ])("produces stable output when formatting %s twice", async (filename, input) => {
        const output = await format(input, filename);
        expect(output).not.toBe(input);
        expect(await format(output, filename)).toBe(output);
    });
});
