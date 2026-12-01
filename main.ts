// Smoky Miso-Tahini Noodles — a one-pack upgraded instant noodle recipe.
// Entry for make.fun's "One Pack, One Seriously Upgraded Bowl"
// (u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
// Node 22, standard library only. Writes the recipe text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set, for local runs):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The whole entry: one complete recipe for a single pack of instant
// noodles — exact amounts for the broth boost, protein, vegetables,
// egg and toppings, timed steps, two variations and three tips.
const recipe = `SMOKY MISO-TAHINI NOODLES

YOU NEED: 1 pack instant noodles (keep the sachet); 1 tbsp white miso; 1 tbsp tahini; 1 tsp rice vinegar; 1 tsp chilli crisp; 60 g pork belly; 1 egg; 30 g spinach; 2 spring onions; 1 tsp sesame seeds; 400 ml water.

COOK: 1. Egg: boil 6½ min from cold, cool, peel, halve. 2. Pork: fry dry-pan, medium-high, 3 min, until crisp. 3. Whisk miso, tahini, vinegar and the sachet with 2 tbsp hot water in a bowl until smooth. 4. Boil the water; cook noodles 2 min, spinach in the last 30 sec. 5. Pour over the mix, stir once, top with pork, egg, spring onions, sesame, chilli crisp. Eat at once.

VARIATIONS: Veggie - 80 g mushrooms in butter, smoked paprika, no pork. Breakfast - no tahini, add butter, fried egg on top.

TIPS: 1. Cook noodles 30 sec under packet time; they finish in the broth, stay springy. 2. Whisk the paste smooth first - miso clumps in boiling water. 3. Eat within five minutes - noodles keep drinking broth; hot water loosens a bowl left sitting.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe, 'utf8');

// The gate's own rule, checked here so a bad build fails loudly
// instead of shipping an invalid entry: 1 to 1000 characters.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry.txt is ${recipe.length} characters, outside 1-1000`);
}
