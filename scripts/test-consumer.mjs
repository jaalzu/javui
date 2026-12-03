import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const playground = join(root, "playgrounds", "next");
const run = (cmd, args, cwd = root) => {
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run("bun", ["run", "--filter", "@sireui/ui", "build"]);

// Remove stale tarballs so the consumer test always installs the one just packed.
for (const name of readdirSync(playground)) {
  if (/^sireui-ui-.*\.tgz$/.test(name)) {
    rmSync(join(playground, name), { force: true });
  }
}

run(
  "bun",
  ["pm", "pack", "--destination", playground],
  join(root, "packages", "ui"),
);
const tgz = readdirSync(playground).find((name) => name.endsWith(".tgz"));
if (!tgz) throw new Error("bun pm pack did not create a tarball");
const packageJson = JSON.parse(
  await Bun.file(join(playground, "package.json")).text(),
);
packageJson.dependencies["@sireui/ui"] = `file:./${tgz}`;
await Bun.write(
  join(playground, "package.json"),
  `${JSON.stringify(packageJson, null, 2)}\n`,
);
rmSync(join(playground, "bun.lock"), { force: true });
rmSync(join(playground, "node_modules", "@sireui"), {
  recursive: true,
  force: true,
});
run("bun", ["install"], playground);
run("bun", ["run", "scripts/check-exports.mjs"], playground);
run("bun", ["run", "build"], playground);
