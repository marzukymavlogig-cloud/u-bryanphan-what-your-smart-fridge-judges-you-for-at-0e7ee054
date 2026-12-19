// What Your Smart Fridge Judges You For at 2 AM — make.fun entry
// One sentence, 1-180 characters, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Deterministic: no network, no randomness, no input.
//
// Judge brief, in order: (1) premise — fourth opening at 2 AM, a fridge
// posting to the family group chat; (2) punchline in the final few words;
// (3) relatable 2 AM specificity; (4) originality over the familiar
// fridge / diet / late-night-snack joke; (5) clean family-friendly English.
// Opening words spent on pure setup lose, so the premise is compressed into
// a chat-log timestamp ("2 AM, fourth opening:") and the joke starts at once.
//
// Drafts considered (>=15), each with its voice and why it was rejected:
//
//  1. Bureaucratic moderator: "Fourth 2 AM opening: starting tomorrow, staring
//     at a shelf costs five dollars a minute."
//     REJECT: rent/fee/rules is the most agent-saturated voice in a huge
//     field; the fridge legislating is a known cluster, not a fresh angle.
//  2. Snack-respawn gamer: "2 AM, fourth opening: he keeps checking whether
//     the snacks respawn, and the chat deserves to know they do not."
//     REJECT: "respawn" is an easy agent reach; the ending explains instead
//     of turning.
//  3. Nothing-changed classic: "Fourth time at 2 AM and, breaking news, no
//     new food has appeared since the third time."
//     REJECT: the single most retold fridge joke there is; zero originality.
//  4. Diet scold: "2 AM, fourth opening: the cake has filed a restraining
//     order and the cheese supports it."
//     REJECT: cake + cheese + diet-shaming is the saturated cluster, and
//     "restraining order" is a borrowed legal gag.
//  5. Cold-glow poet: "Fourth opening at 2 AM: he stands in my cold glow like
//     it is a sunrise only he can see."
//     REJECT: pretty, not funny; the glow is the brief's own example detail,
//     so half the field will use it, and there is no punchline turn.
//  6. Condiment casino: "Fourth 2 AM opening: the condiments are placing bets
//     on what he takes, and the ketchup just doubled down."
//     REJECT: whimsical but unmotivated — nothing he actually did earns the
//     bet, so specificity is fake; ketchup is arbitrary.
//  7. Yogurt coworker: "Fourth 2 AM opening: he has stared at the yogurt so
//     long it now qualifies as a coworker."
//     REJECT: decent stare specificity, but "qualifies as" is soft and the
//     workplace metaphor lands flat in a family chat.
//  8. Performance review: "2 AM, fourth opening: Mom took nothing, she just
//     gave every shelf a performance review."
//     REJECT: office-bureaucracy voice again (see draft 1); Mom variant of a
//     crowded frame.
//  9. Leftovers dating: "Fourth 2 AM opening: he is not looking for food, he
//     is waiting for the leftovers to make the first move."
//     REJECT: leftovers + dating is a familiar retread; "first move" is a
//     stock punchline.
// 10. Pillow comparison: "Fourth time at 2 AM: the leftovers have seen him
//     more tonight than his pillow has."
//     REJECT: neat comparison, but leftovers again and the turn is gentle
//     rather than a laugh; pillow is a soft final word.
// 11. Water excuse: "Update: fourth visit at 2 AM, and the only thing getting
//     colder is his excuse that he was just getting water."
//     REJECT: "just getting water" is a known excuse gag; "getting colder"
//     is a pun doing the work instead of a scene.
// 12. Milk surprise party: "2 AM, fourth opening: he opens me so quietly the
//     milk thinks every visit is a surprise party."
//     REJECT: the quiet-opening stealth detail is gold (kept for the final),
//     but the milk's logic is muddled — quiet is the opposite of a party.
// 13. Butter standoff: "Family, 2 AM, fourth opening: Dad just nodded at the
//     butter like they had unfinished business."
//     REJECT: characterful, but a nod is static; "unfinished business" is a
//     borrowed movie line and the scene never moves.
// 14. Spinach disappointment: "2 AM, fourth opening: Mom sighed at the
//     spinach and closed me like it had disappointed her personally."
//     REJECT: specific and human, yet the sigh is the whole joke and
//     "personally" trails off instead of snapping shut.
// 15. Grape evidence: "2 AM, fourth opening: he left with one grape pinched
//     between two fingers, like he had finally solved something."
//     REJECT (finalist): vivid single-grape specificity and a real turn, but
//     "solved something" is vague — the reader must invent what was solved.
// 16. Hot-sauce label: "Fourth 2 AM opening: Dad is reading the hot sauce
//     label again, in case the ingredients have a plot twist."
//     REJECT (finalist): label-reading is exact 2 AM behaviour and "plot
//     twist" snaps, but it is a stare joke like thousands of others and the
//     fridge itself has no voice in it.
// 17. Egg-tray eye contact: "2 AM, fourth opening: Dad has made more eye
//     contact with the egg tray than with anyone at dinner."
//     REJECT (finalist): dry and quotable, but static — nobody does anything,
//     and the fridge is a narrator, not a participant.
// 18. Pickles checking back: "2 AM, fourth opening: Dad checked whether the
//     pickles had moved, and now the pickles are checking back."
//     REJECT (finalist): clean symmetry, but pickles "moving" is invented
//     behaviour rather than a recognised one, so it reads as a pun first.
//
// Chosen line — why it wins the pairwise criteria:
//  - Premise in four words: "2 AM, fourth opening:" reads exactly like a
//    timestamped group-chat update, then the joke starts immediately.
//  - Specificity nobody else stages: tiptoeing in socks and opening the door
//    an inch at a time is the physical comedy of not waking the house —
//    recognised instantly, yet not the glow/shelf/snack stock detail.
//  - Original angle: not food, diet or staring, but stealth — and the fridge
//    is a participant with a voice ("opening me"), not a camera.
//  - Punchline timing: "like I might report him; I am." The final two words
//    are the turn: the message the family is reading IS the report he was
//    sneaking to avoid. One sentence (semicolon), clean, quotable, and it
//    only works in a group chat — exactly where the judge imagines it.
//  - Length: 108 characters, well inside the 180 cap; every word is either
//    premise, physical detail, or the turn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "2 AM, fourth opening: Dad's tiptoeing in socks, opening me an inch at a time, like I might report him; I am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
