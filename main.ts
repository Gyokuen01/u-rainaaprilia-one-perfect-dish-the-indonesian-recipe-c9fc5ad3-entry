import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `RAWON — East Javanese Black Beef Soup

Beef shank 500 g, cubed; keluak 4 nuts, soaked, flesh scooped; shallots 8; garlic 5 cloves; galangal 3 cm; ginger 2 cm; turmeric 2 cm; candlenuts 3; coriander 1 tsp; cumin 1/2 tsp; lemongrass 2 stalks, bruised; kaffir lime leaves 4; bay leaves 2; tamarind 1 tbsp; palm sugar 1 tsp; salt; water 1.5 L; oil 3 tbsp.

Grind shallots, garlic, galangal, ginger, turmeric, candlenuts, coriander, cumin and keluak flesh into a smooth dark paste. Fry in oil over medium heat 5 minutes until fragrant and the oil separates. Add lemongrass, lime leaves and bay leaves; stir 1 minute. Add beef; sear until browned. Pour in the water, add tamarind and palm sugar, season with salt. Simmer covered on low heat 90 minutes until beef is fork-tender and the broth turns inky black. Rest 10 minutes. Serve steaming hot with rice, bean sprouts, salted egg and sambal. The broth smells deeply nutty and smoky, rich and earthy, with tender beef in every spoonful.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
