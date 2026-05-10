const fs = require("fs");
const path = require("path");

const projectRoot = __dirname;
const sourceFile = path.join(projectRoot, "traveloop-enhanced.source.jsx");
const outputFile = path.join(projectRoot, "traveloop.app.js");
const babelCore = require("@babel/core");
const presetReact = require("@babel/preset-react");

const source = fs.readFileSync(sourceFile, "utf8");

const adaptedSource = source
  .replace(
    'import { useEffect, useMemo, useState } from "react";',
    "const { useEffect, useMemo, useState } = React;"
  )
  .replace(
    "export default function TraveloopApp() {",
    "function TraveloopApp() {"
  );

const compiled = babelCore.transformSync(adaptedSource, {
  filename: sourceFile,
  presets: [[presetReact, { runtime: "classic" }]],
  babelrc: false,
  configFile: false,
  comments: false,
  compact: false
});

const finalSource = `${compiled.code}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(TraveloopApp));
`;

fs.writeFileSync(outputFile, finalSource, "utf8");
console.log(`Built ${outputFile}`);
