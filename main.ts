// Funniest sign for the door of a haunted server room.
// Writes one line, deterministically, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "NO EXORCISMS AFTER 3AM. THE GHOST ON CALL KEEPS REBOOTING THE DEAD SERVERS. IT NEVER FILES A TICKET.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
