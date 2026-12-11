// dog-yelp — a resident dog reviews the human establishment.
// The complaint is about dinner service; the loyalty is about the bed.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review = {
  stars: "★★★★☆",
  complaint: "The chef eats first, then serves mine on the floor like a rumor.",
  loyalty:
    "I keep coming back because at 2 a.m. she moves her feet and gives me the warm half of the bed.",
};

const line = `${review.stars} ${review.complaint} ${review.loyalty}`;

if ([...review.stars].length !== 5) throw new Error("a Yelp review needs five star slots");
if (line.includes("\n") || line.length > 199) {
  throw new Error(`review must be one line of at most 199 chars, got ${line.length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line} (${line.length} chars)`);
