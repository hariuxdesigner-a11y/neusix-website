// Preview builds only (Vercel / Netlify): publish the static design prototypes in prototypes/ under
// /prototypes/<name>/index.html so the team can review them on the preview link. Production builds
// (Hostinger) skip this, so the prototypes never go out on neusix.com.
import { cpSync, existsSync, rmSync } from "node:fs";

const preview = process.env.VERCEL === "1" || process.env.NETLIFY === "true" || process.env.COPY_PROTOTYPES === "1";
const dest = "public/prototypes";
rmSync(dest, { recursive: true, force: true });
if (preview && existsSync("prototypes")) {
  cpSync("prototypes", dest, {
    recursive: true,
    // working sources are not needed to view the pages
    filter: (src) => !/[\\/]film-src([\\/]|$)/.test(src) && !src.endsWith(".py"),
  });
  console.log("copy-prototypes: published prototypes/ to /prototypes");
} else {
  console.log("copy-prototypes: skipped (not a preview build)");
}
