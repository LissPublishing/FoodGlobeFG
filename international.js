const internationalRecipes = [
  {
    id: 'it-carbonara',
    name: 'Spaghetti alla Carbonara',
    country: 'Italy',
    category: 'Pasta',
    time: '25 min',
    description: 'Roman pasta with guanciale, Pecorino Romano, eggs and black pepper.',
    ingredients: ['200 g spaghetti', '100 g guanciale, cubed', '1 egg and 2 yolks', '60 g finely grated Pecorino Romano', 'Black pepper and salt'],
    steps: ['Cook the spaghetti in lightly salted water until al dente. Reserve a mug of pasta water.', 'Cook the guanciale in a skillet over medium heat until crisp. Turn off the heat.', 'Whisk the egg and yolks with most of the cheese and plenty of black pepper.', 'Toss the drained spaghetti with the guanciale. Off the heat, stir in the egg mixture and add pasta water a splash at a time until glossy. Serve with the remaining cheese.']
  },
  {
    id: 'mx-chilaquiles',
    name: 'Chilaquiles Rojos',
    country: 'Mexico',
    category: 'Breakfast',
    time: '30 min',
    description: 'Crisp corn tortilla chips tossed in red salsa and topped with crema and queso fresco.',
    ingredients: ['200 g thick corn tortilla chips', '4 ripe tomatoes', '1 serrano chile', '½ white onion', '2 garlic cloves', '1 tbsp neutral oil', '150 ml water', 'Crema, queso fresco and cilantro'],
    steps: ['Simmer the tomatoes, chile, half the onion and garlic until soft, about 10 minutes. Drain and blend with the water and a pinch of salt.', 'Heat the oil in a skillet. Add the salsa and simmer until it thickens slightly.', 'Toss in the chips just before serving. Top with crema, crumbled queso fresco, sliced remaining onion and cilantro.']
  },
  {
    id: 'ru-syrniki',
    name: 'Syrniki',
    country: 'Russia',
    category: 'Breakfast',
    time: '25 min',
    description: 'Soft farmer-cheese pancakes served with sour cream and jam.',
    ingredients: ['400 g well-drained tvorog or farmer cheese', '1 egg', '2 tbsp sugar', '50 g flour, plus extra for dusting', 'Pinch of salt', '2 tbsp neutral oil', 'Sour cream and jam'],
    steps: ['Mash the cheese, then mix with the egg, sugar, flour and salt.', 'Shape into eight thick rounds and dust each lightly with flour.', 'Fry in the oil over medium-low heat for 3–4 minutes per side, until golden and set. Serve warm with sour cream and jam.']
  },
  {
    id: 'gb-toad-in-the-hole',
    name: 'Toad in the Hole',
    country: 'England',
    category: 'Comfort',
    time: '55 min',
    description: 'Sausages baked into crisp Yorkshire pudding batter.',
    ingredients: ['6 pork sausages', '140 g plain flour', '2 eggs', '200 ml milk', '2 tbsp neutral oil', '½ tsp salt', 'Onion gravy, to serve'],
    steps: ['Heat the oven to 220°C. Whisk the flour, eggs, milk and salt into a smooth batter and let it rest while the oven heats.', 'Toss the sausages with oil in a metal roasting tin and roast for 15 minutes.', 'Carefully pour the batter into the hot tin. Bake for 25–30 minutes, without opening the oven early, until puffed and golden and the sausages reach 71°C. Serve with onion gravy.']
  },
  {
    id: 'jp-oyakodon',
    name: 'Oyakodon',
    country: 'Japan',
    category: 'Rice bowls',
    time: '25 min',
    description: 'Chicken and egg simmered with onion in a sweet-savoury broth and spooned over rice.',
    ingredients: ['250 g boneless chicken thigh', '½ onion, thinly sliced', '150 ml dashi', '2 tbsp soy sauce', '2 tbsp mirin', '1 tsp sugar', '3 eggs', '2 bowls cooked rice'],
    steps: ['Bring the dashi, soy sauce, mirin and sugar to a simmer in a skillet. Add the onion and simmer until softened.', 'Add bite-sized chicken pieces and simmer until they reach 74°C.', 'Lightly beat the eggs, pour them over the chicken and cover briefly until set. Divide over the bowls of rice.']
  },
  {
    id: 'in-chana-masala',
    name: 'Chana Masala',
    country: 'India',
    category: 'Vegetarian',
    time: '35 min',
    description: 'Chickpeas in a spiced tomato and onion sauce, finished with lemon and cilantro.',
    ingredients: ['2 cans chickpeas, drained', '1 onion, chopped', '2 chopped tomatoes', '3 garlic cloves', '2 tsp grated ginger', '2 tbsp oil', '1 tsp each cumin and garam masala', '½ tsp turmeric', '200 ml water', 'Lemon juice and cilantro'],
    steps: ['Fry the onion in oil until golden. Add minced garlic, ginger, cumin and turmeric and stir for 30 seconds.', 'Add the tomatoes and salt and cook until the tomatoes break down.', 'Add the chickpeas and water. Simmer for 15 minutes, crushing a few chickpeas to thicken the sauce. Finish with garam masala, lemon and cilantro.']
  },
  {
    id: 'gr-spanakopita',
    name: 'Spanakopita',
    country: 'Greece',
    category: 'Vegetarian',
    time: '1 hr',
    description: 'Flaky filo pie filled with spinach, feta, spring onions and dill.',
    ingredients: ['450 g frozen chopped spinach, thawed and squeezed dry', '200 g feta', '4 spring onions', '2 tbsp chopped dill', '1 egg', '8 filo sheets', '60 ml olive oil', 'Black pepper'],
    steps: ['Heat the oven to 190°C. Mix the spinach with crumbled feta, sliced spring onions, dill, egg and pepper.', 'Line an oiled 23 cm baking dish with four sheets of filo, brushing each with oil. Spread the filling evenly.', 'Layer on the remaining sheets, oiling each one. Tuck in the edges, score the top and bake for 35–40 minutes until golden.']
  },
  {
    id: 'tr-menemen',
    name: 'Menemen',
    country: 'Türkiye',
    category: 'Breakfast',
    time: '25 min',
    description: 'Soft eggs cooked with peppers, ripe tomatoes and a little pepper paste.',
    ingredients: ['4 eggs', '2 green frying peppers', '4 ripe tomatoes, grated', '2 tbsp olive oil', '1 tsp Turkish pepper paste', 'Salt, black pepper and crusty bread'],
    steps: ['Slice the peppers and sauté them in olive oil until softened.', 'Stir in the pepper paste and grated tomatoes. Season and simmer until thick and saucy, 8–10 minutes.', 'Crack in the eggs and gently stir them through the tomatoes over low heat until set. Serve straight from the pan with bread.']
  },
  {
    id: 'it-ribollita',
    name: 'Ribollita',
    country: 'Italy',
    category: 'Soup',
    time: '55 min',
    description: 'A thick Tuscan soup with white beans, cavolo nero and day-old bread.',
    ingredients: ['1 onion', '1 carrot', '1 celery stalk', '2 garlic cloves', '2 tbsp olive oil', '1 can chopped tomatoes', '2 cans cannellini beans, drained', '200 g cavolo nero, stemmed and chopped', '750 ml vegetable stock', '150 g day-old country bread'],
    steps: ['Dice the onion, carrot and celery and cook in the oil for 8 minutes. Add the minced garlic and cook briefly.', 'Add the tomatoes, stock, kale and beans. Mash some of the beans with a spoon and simmer until the kale is tender, about 25 minutes.', 'Tear in the bread and simmer for another 5 minutes until thick. Season to taste and finish with olive oil.']
  },
  {
    id: 'mx-esquites',
    name: 'Esquites',
    country: 'Mexico',
    category: 'Sides',
    time: '20 min',
    description: 'Warm corn kernels with lime, chile, creamy dressing and crumbled cotija.',
    ingredients: ['500 g corn kernels', '1 tbsp butter', '½ white onion, diced', '1 serrano chile, minced', '100 ml water', '3 tbsp mayonnaise', '1 lime', '50 g cotija', 'Chile powder and salt'],
    steps: ['Soften the onion and chile in butter. Add corn and cook until lightly golden.', 'Add the water and salt and simmer until the corn is tender and the liquid has nearly evaporated.', 'Divide into cups and stir in the mayonnaise and lime juice. Finish with crumbled cotija and chile powder.']
  },
  {
    id: 'ru-mushroom-stroganoff',
    name: 'Mushroom Stroganoff',
    country: 'Russia',
    category: 'Comfort',
    time: '30 min',
    description: 'A meatless take on the Russian classic, with browned mushrooms in a sour cream sauce.',
    ingredients: ['500 g mushrooms, sliced', '1 onion, thinly sliced', '2 tbsp butter', '1 tbsp flour', '250 ml vegetable stock', '1 tsp Dijon mustard', '120 g sour cream', 'Chopped dill', 'Cooked egg noodles'],
    steps: ['Brown the mushrooms in batches in butter. Add the onion and cook until soft.', 'Stir in the flour for one minute. Gradually add the stock and mustard, then simmer until the sauce thickens.', 'Turn the heat to low and stir in the sour cream. Season with salt and pepper, sprinkle with dill and spoon over noodles.']
  },
  {
    id: 'gb-apple-crumble',
    name: 'Apple Crumble',
    country: 'England',
    category: 'Dessert',
    time: '50 min',
    description: 'Tart baked apples beneath a buttery oat crumble.',
    ingredients: ['750 g cooking apples', '50 g sugar', '1 tsp cinnamon', '120 g plain flour', '60 g rolled oats', '90 g cold butter', '60 g light brown sugar', 'Custard, to serve'],
    steps: ['Heat the oven to 190°C. Peel, core and slice the apples, then toss with the sugar and cinnamon in a baking dish.', 'Rub the cold butter into the flour until crumbly. Stir in the oats and brown sugar and scatter over the apples.', 'Bake for 35–40 minutes until the apples bubble and the topping is golden. Serve warm with custard.']
  },
  {
    id: 'jp-okonomiyaki',
    name: 'Okonomiyaki',
    country: 'Japan',
    category: 'Comfort',
    time: '30 min',
    description: 'An Osaka-style savoury cabbage pancake topped with a tangy sauce.',
    ingredients: ['250 g green cabbage, shredded', '2 sliced spring onions', '100 g plain flour', '120 ml dashi', '2 eggs', '1 tbsp neutral oil', 'Okonomiyaki sauce, Japanese mayonnaise and aonori'],
    steps: ['Whisk the flour, dashi and eggs into a batter. Fold in the cabbage and spring onions.', 'Heat the oil in a skillet and shape half the mixture into a thick round. Cook over medium heat for 4–5 minutes per side until cooked through. Repeat with the rest.', 'Drizzle with sauce and mayonnaise and sprinkle with aonori.']
  },
  {
    id: 'in-jeera-aloo',
    name: 'Jeera Aloo',
    country: 'India',
    category: 'Sides',
    time: '30 min',
    description: 'Potatoes tossed with toasted cumin, turmeric and a squeeze of lemon.',
    ingredients: ['600 g potatoes', '2 tbsp neutral oil', '2 tsp cumin seeds', '½ tsp turmeric', '½ tsp ground coriander', '1 green chile, chopped', '½ lemon', 'Salt and cilantro'],
    steps: ['Cut the potatoes into bite-sized pieces and boil in salted water until just tender. Drain thoroughly.', 'Heat the oil and fry the cumin seeds until fragrant. Add the chile, turmeric and coriander and stir briefly.', 'Toss in the potatoes and cook until the edges turn golden. Finish with lemon juice and cilantro.']
  },
  {
    id: 'gr-fasolada',
    name: 'Fasolada',
    country: 'Greece',
    category: 'Soup',
    time: '40 min',
    description: 'A Greek white-bean soup with carrots, celery, tomatoes and olive oil.',
    ingredients: ['2 cans white beans, drained', '1 onion', '2 carrots', '2 celery stalks', '3 tbsp olive oil', '1 tbsp tomato paste', '1 can chopped tomatoes', '750 ml vegetable stock', '1 bay leaf'],
    steps: ['Dice the vegetables and cook them in half the oil for 8 minutes. Stir in the tomato paste for one minute.', 'Add the chopped tomatoes, beans, stock and bay leaf. Simmer for 25 minutes until the vegetables are tender.', 'Remove the bay leaf, season and swirl in the rest of the olive oil before serving.']
  },
  {
    id: 'tr-mercimek-corbasi',
    name: 'Mercimek Çorbası',
    country: 'Türkiye',
    category: 'Soup',
    time: '40 min',
    description: 'A smooth red lentil soup served with lemon and pepper butter.',
    ingredients: ['200 g red lentils, rinsed', '1 onion, chopped', '1 carrot, chopped', '2 tbsp olive oil', '1 tsp ground cumin', '1 litre vegetable stock', '1 tbsp butter', '1 tsp Aleppo pepper', 'Lemon wedges'],
    steps: ['Cook the onion and carrot in olive oil until beginning to soften. Add the cumin and stir for 30 seconds.', 'Add the lentils and stock. Simmer for 25 minutes until the lentils are soft, then blend until smooth and season.', 'Melt the butter in a small pan, stir in the Aleppo pepper and drizzle over each bowl. Serve with lemon.']
  }
];
