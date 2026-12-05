import * as fs from "node:fs";

// "Unsent" — a poem about the last message never sent.
// Written for the make.fun bounty "A Poem for the Last Message
// You Never Sent". Original work, plain text, under 1000 chars.
const POEM = `Unsent

At 2 a.m. I typed it all out —
I'm sorry. I miss you. Come back.
The cursor blinked, and blinked,
and I held delete until the words were gone,
the way the tide takes a name written in sand.

My drafts are full of you:
the apology I rehearsed in the shower,
the birthday text I sent only in my head,
the goodbye I keep rewriting
because every version sounds like staying.

Your phone never lit up that night.
No small buzz on the nightstand, no glow
against the dark. Only this —
one sentence, carried for years,
unsent, unanswered, still warm
in the pocket of a coat I never wear.
`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", POEM, "utf8");
