const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

// CRA copies the public directory by default. Publish only the compiled app,
// its one authorized profile photo, and dependency notices. Never copy
// historical video assets, source maps, or unrelated public files.
const dist = path.resolve("dist");
fs.rmSync(dist, { recursive: true, force: true });
const result = spawnSync(process.execPath, [require.resolve("react-scripts/bin/react-scripts"), "build"], {
  stdio: "inherit",
  env: { ...process.env, BUILD_PATH: dist, GENERATE_SOURCEMAP: "false" },
});
if (result.status !== 0) {
  fs.rmSync(dist, { recursive: true, force: true });
  process.exit(result.status ?? 1);
}
const root = new Set(["index.html", "asset-manifest.json", "mg-logo.svg", "static"]);
for (const entry of fs.readdirSync(dist)) {
  if (!root.has(entry)) fs.rmSync(path.join(dist, entry), { recursive: true, force: true });
}
const photos = /^michaela\.[\da-f]+\.png$/i;
function verify(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) verify(p);
    else if (!/\.(js|css|html|json|txt)$/i.test(entry.name) && !photos.test(entry.name) && entry.name !== "mg-logo.svg") {
      fs.rmSync(dist, { recursive: true, force: true });
      throw new Error("Unexpected asset in portfolio output: " + entry.name);
    }
  }
}
verify(dist);
console.log("Portfolio publication checked: only compiled code and authorized portrait.");
