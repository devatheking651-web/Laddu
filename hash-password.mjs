import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({ input: stdin, output: stdout });
const password = await rl.question("Enter a new admin password (minimum 12 characters): ");
rl.close();

if (password.length < 12) {
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}

console.log("\nCopy this hash into ADMIN_PASSWORD_HASH in Vercel:");
console.log(await bcrypt.hash(password, 12));
