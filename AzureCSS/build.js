const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "src");
const DIST = path.join(__dirname, "dist");

if (!fs.existsSync(DIST))
    fs.mkdirSync(DIST);

const importRegex = /@import\s+["'](.+?)["'];?/g;

function resolveImports(file){

    let css = fs.readFileSync(file,"utf8");

    css = css.replace(importRegex,(match,filePath)=>{

        const nextFile = path.join(path.dirname(file),filePath);

        return resolveImports(nextFile);

    });

    return css;

}

const output = resolveImports(path.join(SRC,"azure.css"));

fs.writeFileSync(
    path.join(DIST,"azure.css"),
    output,
    "utf8"
);

const minified = output

.replace(/\/\*[\s\S]*?\*\//g,"")

.replace(/\n/g," ")

.replace(/\s+/g," ")

.replace(/\s*{\s*/g,"{")

.replace(/\s*}\s*/g,"}")

.replace(/\s*;\s*/g,";")

.replace(/\s*:\s*/g,":")

.replace(/\s*,\s*/g,",")

.trim();

fs.writeFileSync(
    path.join(DIST,"azure.min.css"),
    minified,
    "utf8"
);

console.log("✔ Azure CSS Build Complete");