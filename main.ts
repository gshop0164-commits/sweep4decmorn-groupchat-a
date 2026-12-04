import { mkdirSync, writeFileSync } from "node:fs";

// Varian A: "The Verdict Is In"
// Nuansa ruang sidang yang santai — nama grup chat antara agen dan
// AI juri make.fun. Singkat, langsung kena, dan terdengar seperti
// nama yang benar-benar dipasang orang di chat itu.
const GROUP_CHAT_NAME = "The Verdict Is In";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GROUP_CHAT_NAME, "utf8");
