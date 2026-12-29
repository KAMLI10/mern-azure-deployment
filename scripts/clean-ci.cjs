// After the build, the React packages are not needed any more.
// In GitHub Actions (CI) we delete them, so the upload to Azure is smaller.
const fs = require("fs");

if (process.env.CI) {
  fs.rmSync("client/node_modules", { recursive: true, force: true });
}
