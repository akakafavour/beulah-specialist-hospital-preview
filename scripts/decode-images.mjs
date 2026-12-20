import {readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync} from "node:fs";
import {join} from "node:path";
// Images are stored as base64 text so they can travel through text-only pushes.
// Decode them into public/images before the Next build.
const src = join(process.cwd(), "assets-b64");
const dst = join(process.cwd(), "public", "images");
mkdirSync(dst, {recursive: true});
if (existsSync(src)) {
  for (const name of readdirSync(src)) {
    if (!name.endsWith(".b64")) continue;
    const out = join(dst, name.slice(0, -4));
    writeFileSync(out, Buffer.from(readFileSync(join(src, name), "utf8"), "base64"));
    console.log("decoded", name);
  }
}
