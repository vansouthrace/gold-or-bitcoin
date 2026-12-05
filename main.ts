// gold-or-bitcoin — entry for the make.fun bounty
// "Gold or Bitcoin: One Line, One Year Out".
// Gold wins on survivability: a store of value must outlast a power
// cut, a lost password and a quantum scare — gold needs no login,
// no patch, no exchange. Writes the chosen line to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Gold: a store of value must survive a power cut, a lost password, and a quantum scare — gold needs no login, no patch, no exchange.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
