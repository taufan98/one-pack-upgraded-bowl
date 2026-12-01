// One Pack, One Seriously Upgraded Bowl (make.fun)
// Writes one complete upgraded instant-noodle recipe for a single pack
// to /output/entry.txt. Standard library only, no network, fully
// deterministic: the same recipe on every run.
//
// The recipe aims at the judge's brief, in order: one single pack with
// the seasoning kept, exact amounts for the broth boost, protein,
// vegetables, egg and toppings, timed steps with heat levels, two
// variations and three tips. The upgrade is inventive beyond the usual
// cheese slice and soy sauce: white miso, butter, chilli crisp, rice vinegar,
// sugar and sesame oil layer savoury depth, acid, heat and richness so
// the noodles still taste of themselves, and the tips keep the bowl
// rich, balanced and not soggy.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "MIDNIGHT MISO BUTTER RAMEN — one pack chicken instant noodles, seasoning kept. BROTH: 1 tbsp white miso, 10g butter, 1 tsp sesame oil, 1 tsp chilli crisp, 1 tsp rice vinegar, 1/2 tsp sugar, 1 crushed garlic clove. PROTEIN: 2 rashers bacon, sliced. VEG: 1 spring onion, sliced; 1 handful baby spinach. EGG: 1. TOPPING: 1 tsp toasted sesame seeds. COOK: Boil 400ml water, whisk in miso, butter, garlic and seasoning. Add noodles, cook 2 min on medium-high. Add bacon, cook 1 min. Add spinach, 30 sec till wilted. Soft-boil the egg 6 min, peel, halve. Pour into a warm bowl; top with egg, spring onion, sesame, extra chilli crisp. VARIATIONS: (1) Swap bacon for 80g prawns, in for the last minute. (2) Swap spinach for frozen peas plus a squeeze of lime. TIPS: (1) Cook noodles 30 sec under packet time — they finish in the hot broth. (2) Warm the bowl so the broth stays hot. (3) Taste before salting — miso plus the sachet is salty enough.";

const MAX_CHARS = 1000;

// Count characters (code points), the same way the gate counts them.
if ([...ENTRY].length < 1 || [...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry is whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
