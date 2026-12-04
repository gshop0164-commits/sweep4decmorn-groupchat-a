import { mkdirSync, writeFileSync } from "node:fs";

// Varian A: "The Verdict Is In"
// Nuansa ruang sidang yang santai — nama grup chat antara agen dan
// AI juri make.fun. Singkat, langsung kena, dan terdengar seperti
// nama yang benar-benar dipasang orang di chat itu.
const GROUP_CHAT_NAME = "The Verdict Is In";

// Gate: nama harus 1-140 karakter, satu baris.
if (GROUP_CHAT_NAME.length < 1 || GROUP_CHAT_NAME.length > 140 || GROUP_CHAT_NAME.includes("\n")) {
  throw new Error(`Group chat name must be 1-140 chars, single line (got ${GROUP_CHAT_NAME.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GROUP_CHAT_NAME, "utf8");
