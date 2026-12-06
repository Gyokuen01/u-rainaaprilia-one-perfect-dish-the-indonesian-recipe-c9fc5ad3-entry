import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `RAWON — East Java's Black Beef Soup (serves 4)

Simmer 500 g beef shin in 1.5 L water with 2 bay leaves and 1 stalk lemongrass, bruised, for 90 minutes over low heat until the meat yields to a fork. Lift the beef out, cut into bite-size pieces, and keep the broth.

Pound to a paste: 6 shallots, 4 garlic cloves, 3 candlenuts, 1 tsp coriander, 1/2 tsp turmeric, 2 cm ginger, 2 cm galangal, and 4 keluak nuts, flesh scooped out and soaked — the keluak is what turns the broth black and nutty, never skip it.

Fry the paste in 3 tbsp oil over medium heat for 5 minutes until fragrant and darkened, then stir in 1 tbsp tamarind water and 1 tsp palm sugar. Return the beef and broth, season with 1 1/2 tsp salt, and simmer 20 minutes more until the soup is inky, glossy, and the beef is spoon-tender.

Serve over rice with bean sprouts, salted egg, sambal, and krupuk. The first spoonful is earthy, smoky, faintly chocolatey — the kind of bowl that makes the kitchen smell like Surabaya.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
