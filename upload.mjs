cat > upload.mjs << 'EOF'
import { create } from "@storacha/client";
import { filesFromPaths } from "files-from-path";
import fs from "fs";

async function main() {
  const client = await create();
  const account = await client.login("oyebodeayomikun2023@gmail.com");
  console.log("✅ Logged in!");
  await account.plan.wait();
  fs.writeFileSync("hello-storacha-js.txt", "Hello Storacha from JS 
client!");
  const files = await filesFromPaths(["hello-storacha-js.txt"]);
  const cid = await client.uploadDirectory(files);
  console.log("📁 Uploaded! CID:", cid);
  console.log(🌐 Access via: https://${cid}.ipfs.storacha.link);
}

main().catch(console.error);
EOF

