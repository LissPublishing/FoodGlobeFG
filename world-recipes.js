const worldRecipes = [
  {
    "id": "it-cacio-e-pepe",
    "name": "Cacio e Pepe",
    "country": "Italy",
    "category": "Pasta",
    "time": "20 min",
    "description": "Roman spaghetti in a creamy Pecorino and toasted black pepper sauce.",
    "ingredients": [
      "200 g spaghetti",
      "100 g finely grated Pecorino Romano",
      "2 tsp coarsely ground black pepper",
      "Salt"
    ],
    "steps": [
      "Cook the spaghetti in lightly salted water until just shy of al dente. Reserve 300 ml of the starchy water.",
      "Toast the pepper in a dry skillet for 30 seconds. Add a splash of pasta water and toss in the drained spaghetti.",
      "Take the pan off the heat. Mix the grated cheese with a little warm pasta water, then toss it through the pasta, loosening with more water until glossy."
    ]
  },
  {
    "id": "it-risotto-milanese",
    "name": "Risotto alla Milanese",
    "country": "Italy",
    "category": "Rice",
    "time": "40 min",
    "description": "Saffron gives this Milanese risotto its golden colour and floral aroma.",
    "ingredients": [
      "250 g Carnaroli or Arborio rice",
      "1 small onion, minced",
      "50 g butter",
      "100 ml dry white wine",
      "900 ml hot chicken stock",
      "1 large pinch saffron",
      "60 g grated Parmesan"
    ],
    "steps": [
      "Steep the saffron in 100 ml of the hot stock. Soften the onion in half the butter, add the rice and stir for two minutes.",
      "Add the wine and cook until nearly dry. Add the hot stock a ladle at a time, stirring often and waiting until each addition is absorbed.",
      "Add the saffron stock towards the end. Once the rice is tender with a slight bite, turn off the heat and stir in the remaining butter and Parmesan."
    ]
  },
  {
    "id": "it-tiramisu",
    "name": "Tiramisù",
    "country": "Italy",
    "category": "Dessert",
    "time": "30 min + chilling",
    "description": "Coffee-soaked ladyfingers layered with mascarpone cream and cocoa.",
    "ingredients": [
      "250 g mascarpone",
      "200 ml cold whipping cream",
      "50 g sugar",
      "200 g ladyfingers",
      "250 ml strong cooled espresso",
      "2 tbsp unsweetened cocoa"
    ],
    "steps": [
      "Whip the cream and sugar to soft peaks. Stir the mascarpone until smooth and fold in the whipped cream.",
      "Dip each ladyfinger briefly in the espresso. Arrange a layer in a 20 cm dish, cover with half the cream and repeat.",
      "Cover and refrigerate for at least four hours. Dust with cocoa just before serving."
    ]
  },
  {
    "id": "mx-pozole",
    "name": "Pozole Rojo",
    "country": "Mexico",
    "category": "Soup",
    "time": "2 hr 15 min",
    "description": "Pork and hominy simmered in a brick-red dried-chile broth.",
    "ingredients": [
      "650 g pork shoulder, cubed",
      "2 cans corn hominy, drained (about 500 g)",
      "4 guajillo chiles",
      "2 ancho chiles",
      "1 white onion",
      "4 garlic cloves",
      "1.5 litres water",
      "1 tsp Mexican oregano",
      "Shredded cabbage, radishes and lime"
    ],
    "steps": [
      "Simmer the pork with half the onion, two garlic cloves, water and salt until nearly tender, about 75 minutes. Skim the broth as needed.",
      "Stem and seed the chiles. Soak them in hot water for 20 minutes, then blend with the remaining onion and garlic and a ladle of broth. Strain into the pot.",
      "Add the hominy and oregano and simmer for 30 minutes or until the pork is tender. Serve with cabbage, radishes and lime."
    ]
  },
  {
    "id": "mx-tacos-al-pastor",
    "name": "Tacos al Pastor",
    "country": "Mexico",
    "category": "Tacos",
    "time": "40 min + marinating",
    "description": "Thin pork steaks in a chile and achiote marinade, served with charred pineapple.",
    "ingredients": [
      "600 g boneless pork shoulder, thinly sliced",
      "3 guajillo chiles",
      "25 g achiote paste",
      "80 ml orange juice",
      "2 tbsp cider vinegar",
      "2 garlic cloves",
      "250 g pineapple",
      "Corn tortillas, minced onion and cilantro"
    ],
    "steps": [
      "Stem and seed the chiles, soak for 20 minutes in hot water and drain. Blend with achiote, orange juice, vinegar, garlic and salt.",
      "Coat the pork and marinate in the refrigerator for at least two hours. Sear in batches on a hot grill or skillet until browned and at least 63°C, then rest three minutes.",
      "Char slices of pineapple in the same pan. Slice the pork and serve in warm tortillas with chopped pineapple, onion and cilantro."
    ]
  },
  {
    "id": "mx-huevos-rancheros",
    "name": "Huevos Rancheros",
    "country": "Mexico",
    "category": "Breakfast",
    "time": "30 min",
    "description": "Fried eggs and warm corn tortillas topped with a cooked tomato and chile salsa.",
    "ingredients": [
      "4 corn tortillas",
      "4 eggs",
      "4 tomatoes",
      "½ white onion",
      "1 jalapeño",
      "1 garlic clove",
      "2 tbsp neutral oil",
      "200 g refried beans"
    ],
    "steps": [
      "Char the tomatoes, half onion and jalapeño in a dry pan. Blend with the garlic and a pinch of salt, then simmer the salsa for eight minutes.",
      "Warm the beans and lightly fry the tortillas in half the oil.",
      "Fry the eggs in the remaining oil to your preferred doneness. Top each tortilla with beans, an egg and warm salsa."
    ]
  },
  {
    "id": "ru-pelmeni",
    "name": "Pelmeni",
    "country": "Russia",
    "category": "Dumplings",
    "time": "1 hr 30 min",
    "description": "Small dumplings filled with pork, beef and onion, served with sour cream.",
    "ingredients": [
      "350 g plain flour",
      "1 egg",
      "140 ml water",
      "200 g ground beef",
      "200 g ground pork",
      "1 small onion, grated",
      "Salt and pepper",
      "Sour cream"
    ],
    "steps": [
      "Knead flour, egg, water and half a teaspoon of salt into a smooth dough. Cover and rest for 30 minutes.",
      "Combine the meats, onion, salt and pepper. Roll the dough thin, cut 6 cm rounds and seal a teaspoon of filling in each. Pinch the corners together.",
      "Boil in batches in salted water until the filling reaches 71°C, about five minutes after the dumplings float. Serve with sour cream."
    ]
  },
  {
    "id": "ru-blini",
    "name": "Blini",
    "country": "Russia",
    "category": "Breakfast",
    "time": "35 min",
    "description": "Thin milk pancakes with buttery edges, ready for jam or sour cream.",
    "ingredients": [
      "180 g plain flour",
      "2 eggs",
      "450 ml milk",
      "1 tbsp sugar",
      "½ tsp salt",
      "2 tbsp melted butter",
      "Neutral oil for the pan"
    ],
    "steps": [
      "Whisk the eggs with half the milk, sugar and salt. Add flour, then whisk in the remaining milk and butter. Rest for ten minutes.",
      "Lightly oil a hot skillet and swirl in a small ladleful of batter to make a thin pancake.",
      "Cook until the edges lift, then flip for about 20 seconds. Stack the blini and serve warm."
    ]
  },
  {
    "id": "ru-olivier-salad",
    "name": "Olivier Salad",
    "country": "Russia",
    "category": "Salad",
    "time": "40 min + cooling",
    "description": "Diced potatoes, carrots, peas and pickles in a creamy dressing.",
    "ingredients": [
      "400 g potatoes",
      "150 g carrots",
      "3 eggs",
      "150 g frozen peas",
      "120 g dill pickles",
      "150 g cooked chicken or bologna",
      "100 g mayonnaise",
      "Black pepper"
    ],
    "steps": [
      "Boil the whole potatoes and carrots until tender, then cool and peel. Hard-boil the eggs and cook the peas separately.",
      "Dice the potatoes, carrots, eggs, pickles and chicken into pieces about the size of the peas.",
      "Fold together with mayonnaise and black pepper. Refrigerate until cold before serving."
    ]
  },
  {
    "id": "gb-shepherds-pie",
    "name": "Shepherd’s Pie",
    "country": "England",
    "category": "Comfort",
    "time": "1 hr 15 min",
    "description": "A savoury minced lamb filling capped with golden mashed potatoes.",
    "ingredients": [
      "700 g floury potatoes",
      "60 ml milk",
      "35 g butter",
      "500 g ground lamb",
      "1 onion",
      "1 carrot",
      "1 tbsp tomato paste",
      "250 ml beef or lamb stock",
      "1 tbsp Worcestershire sauce",
      "100 g peas"
    ],
    "steps": [
      "Boil the peeled potatoes until tender, drain and mash with milk and butter. Heat the oven to 200°C.",
      "Brown the lamb, then add diced onion and carrot and cook until softened. Stir in tomato paste, stock and Worcestershire sauce. Simmer until thick and add the peas.",
      "Transfer to a baking dish, spread the mash over the top and roughen it with a fork. Bake for 25 minutes until bubbling and golden."
    ]
  },
  {
    "id": "gb-yorkshire-pudding",
    "name": "Yorkshire Puddings",
    "country": "England",
    "category": "Sides",
    "time": "35 min",
    "description": "Crisp, hollow batter puddings for a Sunday roast.",
    "ingredients": [
      "140 g plain flour",
      "4 eggs",
      "200 ml milk",
      "½ tsp salt",
      "2 tbsp neutral oil"
    ],
    "steps": [
      "Whisk the flour, eggs and salt together, then gradually add the milk. Rest the batter for 10 minutes.",
      "Heat the oven to 220°C. Divide the oil among eight metal muffin cups and heat the tin for five minutes.",
      "Pour the batter into the hot cups and bake for 20–25 minutes until puffed and deep golden. Keep the oven door closed while they rise."
    ]
  },
  {
    "id": "gb-sticky-toffee-pudding",
    "name": "Sticky Toffee Pudding",
    "country": "England",
    "category": "Dessert",
    "time": "55 min",
    "description": "A soft date sponge served warm with buttery toffee sauce.",
    "ingredients": [
      "175 g pitted dates, chopped",
      "180 ml boiling water",
      "1 tsp baking soda",
      "60 g butter plus 50 g for the sauce",
      "130 g dark brown sugar plus 100 g for the sauce",
      "2 eggs",
      "160 g self-raising flour",
      "150 ml double cream"
    ],
    "steps": [
      "Pour the boiling water over the dates and baking soda and soak for ten minutes. Heat the oven to 175°C and grease a 20 cm dish.",
      "Cream the 60 g butter with 130 g sugar, beat in the eggs, then fold in the flour and date mixture. Bake for 30–35 minutes until set.",
      "Simmer the remaining butter and sugar with the cream for five minutes. Spoon the hot sauce over portions of warm pudding."
    ]
  },
  {
    "id": "jp-katsudon",
    "name": "Katsudon",
    "country": "Japan",
    "category": "Rice bowls",
    "time": "40 min",
    "description": "Crisp breaded pork simmered briefly with onion and egg over rice.",
    "ingredients": [
      "2 boneless pork chops",
      "30 g flour",
      "4 eggs",
      "80 g panko",
      "Oil for frying",
      "½ onion, sliced",
      "150 ml dashi",
      "2 tbsp soy sauce",
      "2 tbsp mirin",
      "2 bowls cooked rice"
    ],
    "steps": [
      "Dust the pork in flour, dip in one beaten egg and coat in panko. Fry until golden and at least 63°C, rest three minutes and slice.",
      "Simmer onion, dashi, soy sauce and mirin in a skillet until the onion softens. Add the sliced cutlets.",
      "Pour in the other three eggs, lightly beaten, and cover until just set. Divide the pork, egg and broth over the rice."
    ]
  },
  {
    "id": "jp-miso-soup",
    "name": "Miso Soup",
    "country": "Japan",
    "category": "Soup",
    "time": "15 min",
    "description": "A light dashi broth with miso, soft tofu, wakame and spring onion.",
    "ingredients": [
      "800 ml dashi",
      "3 tbsp miso paste",
      "150 g soft tofu",
      "1 tbsp dried wakame",
      "2 spring onions"
    ],
    "steps": [
      "Soak the wakame in water for five minutes and drain. Cube the tofu and slice the spring onions.",
      "Bring the dashi to a gentle simmer and add the tofu and wakame.",
      "Remove from the heat and dissolve the miso in a ladleful of broth before stirring it back in. Top with spring onions and serve."
    ]
  },
  {
    "id": "jp-onigiri",
    "name": "Salmon Onigiri",
    "country": "Japan",
    "category": "Rice",
    "time": "35 min",
    "description": "Hand-shaped rice triangles filled with salted salmon and wrapped in nori.",
    "ingredients": [
      "300 g short-grain Japanese rice",
      "360 ml water",
      "120 g salmon fillet",
      "½ tsp fine salt, plus more for shaping",
      "2 nori sheets"
    ],
    "steps": [
      "Rinse the rice until the water runs almost clear. Cook with the measured water and let stand covered for 10 minutes.",
      "Season the salmon, grill or broil until cooked through and flake it, removing any bones.",
      "With damp salted hands, flatten a handful of warm rice. Enclose a spoonful of salmon, press into a triangle and wrap with a strip of nori. Repeat."
    ]
  },
  {
    "id": "in-dal-tadka",
    "name": "Dal Tadka",
    "country": "India",
    "category": "Vegetarian",
    "time": "45 min",
    "description": "Soft yellow lentils topped with cumin, garlic and dried chiles sizzled in ghee.",
    "ingredients": [
      "200 g split pigeon peas or yellow moong dal",
      "750 ml water",
      "½ tsp turmeric",
      "1 tomato, chopped",
      "2 tbsp ghee",
      "1 tsp cumin seeds",
      "3 garlic cloves",
      "2 dried red chiles",
      "Lemon and cilantro"
    ],
    "steps": [
      "Rinse the lentils and simmer with water, turmeric and tomato until soft, 25–35 minutes. Whisk lightly and season with salt.",
      "Heat the ghee in a small pan. Add cumin seeds, sliced garlic and dried chiles and cook until the garlic turns pale gold.",
      "Pour the hot seasoning over the dal and finish with lemon and chopped cilantro."
    ]
  },
  {
    "id": "in-palak-paneer",
    "name": "Palak Paneer",
    "country": "India",
    "category": "Vegetarian",
    "time": "35 min",
    "description": "Paneer cubes in a smooth, warmly spiced spinach sauce.",
    "ingredients": [
      "400 g spinach",
      "250 g paneer, cubed",
      "1 onion",
      "2 garlic cloves",
      "2 tsp grated ginger",
      "1 green chile",
      "1 tsp cumin seeds",
      "½ tsp garam masala",
      "2 tbsp oil",
      "2 tbsp cream"
    ],
    "steps": [
      "Blanch the spinach for one minute, cool it in cold water and drain. Blend with the green chile and a splash of water.",
      "Toast the cumin in oil, then cook the chopped onion until golden. Add minced garlic and ginger and cook for a minute.",
      "Add the spinach and simmer for five minutes. Stir in the paneer, garam masala, salt and cream and heat gently for three minutes."
    ]
  },
  {
    "id": "in-kheer",
    "name": "Rice Kheer",
    "country": "India",
    "category": "Dessert",
    "time": "50 min",
    "description": "A slow-cooked milk and rice pudding flavoured with cardamom.",
    "ingredients": [
      "60 g basmati rice",
      "1 litre whole milk",
      "65 g sugar",
      "½ tsp ground cardamom",
      "25 g pistachios",
      "25 g raisins"
    ],
    "steps": [
      "Rinse the rice and soak it in water for 20 minutes. Drain.",
      "Bring the milk to a simmer in a heavy saucepan, add the rice and cook gently, stirring often, until thick and the rice is tender, 35–40 minutes.",
      "Add sugar, cardamom and raisins, then cook for another five minutes. Top with chopped pistachios and serve warm or chilled."
    ]
  },
  {
    "id": "gr-moussaka",
    "name": "Greek Moussaka",
    "country": "Greece",
    "category": "Comfort",
    "time": "1 hr 45 min",
    "description": "Layers of roasted aubergine and spiced meat sauce under a golden béchamel.",
    "ingredients": [
      "2 large aubergines",
      "3 tbsp olive oil",
      "450 g ground lamb or beef",
      "1 onion",
      "2 garlic cloves",
      "400 g crushed tomatoes",
      "½ tsp cinnamon",
      "45 g butter",
      "45 g flour",
      "500 ml milk",
      "40 g grated Parmesan",
      "1 egg yolk"
    ],
    "steps": [
      "Slice and oil the aubergines. Roast at 220°C for 25 minutes. Brown the mince and chopped onion, add minced garlic, tomatoes and cinnamon and simmer until thick.",
      "Melt the butter, whisk in the flour and gradually add milk. Cook until thick. Off the heat, whisk in the cheese and then the yolk.",
      "Layer aubergine, meat sauce and aubergine in a baking dish. Cover with béchamel and bake at 190°C for 35–40 minutes. Rest 15 minutes."
    ]
  },
  {
    "id": "gr-tzatziki",
    "name": "Tzatziki",
    "country": "Greece",
    "category": "Sides",
    "time": "15 min + chilling",
    "description": "Thick yoghurt with cucumber, garlic, dill and olive oil.",
    "ingredients": [
      "300 g strained Greek yoghurt",
      "1 small cucumber",
      "1 garlic clove",
      "1 tbsp olive oil",
      "1 tbsp lemon juice",
      "2 tbsp chopped dill",
      "Salt"
    ],
    "steps": [
      "Grate the cucumber, salt it lightly and let it stand for five minutes. Squeeze out the excess water.",
      "Stir the cucumber into the yoghurt with grated garlic, oil, lemon juice and dill.",
      "Taste for salt and chill for at least 20 minutes before serving."
    ]
  },
  {
    "id": "gr-horiatiki",
    "name": "Horiatiki Greek Salad",
    "country": "Greece",
    "category": "Salad",
    "time": "15 min",
    "description": "Tomatoes, cucumber, red onion, olives and a slab of feta dressed with oregano.",
    "ingredients": [
      "3 ripe tomatoes",
      "1 cucumber",
      "½ red onion",
      "1 green pepper",
      "80 g Kalamata olives",
      "150 g feta",
      "3 tbsp olive oil",
      "1 tbsp red-wine vinegar",
      "1 tsp dried oregano"
    ],
    "steps": [
      "Cut the tomatoes into wedges and slice the cucumber, onion and pepper.",
      "Toss the vegetables and olives with olive oil, vinegar and a pinch of salt.",
      "Top with the feta in large pieces and finish with oregano."
    ]
  },
  {
    "id": "tr-icli-kofte",
    "name": "İçli Köfte",
    "country": "Türkiye",
    "category": "Dumplings",
    "time": "1 hr 20 min",
    "description": "Bulgur shells stuffed with spiced beef and walnuts, then fried until crisp.",
    "ingredients": [
      "250 g fine bulgur",
      "200 ml boiling water",
      "60 g semolina",
      "1 egg",
      "1 tbsp red pepper paste",
      "300 g ground beef",
      "1 onion",
      "50 g chopped walnuts",
      "1 tsp paprika",
      "Oil for frying"
    ],
    "steps": [
      "Cover the bulgur with the boiling water and rest for 15 minutes. Knead with semolina, egg, pepper paste and salt until pliable.",
      "Brown the beef with finely chopped onion. Add walnuts, paprika and salt and let cool completely.",
      "With wet hands, hollow out golf-ball-sized portions of bulgur dough, fill and seal. Fry in 175°C oil in batches until deeply golden."
    ]
  },
  {
    "id": "tr-gozleme",
    "name": "Spinach and Feta Gözleme",
    "country": "Türkiye",
    "category": "Flatbread",
    "time": "55 min",
    "description": "Thin griddled flatbreads with spinach, feta and spring onion inside.",
    "ingredients": [
      "300 g flour",
      "180 ml warm water",
      "½ tsp salt",
      "2 tbsp olive oil",
      "200 g spinach",
      "150 g feta",
      "3 spring onions"
    ],
    "steps": [
      "Knead flour, water, salt and half the oil. Divide into four balls and rest covered for 20 minutes.",
      "Chop spinach and spring onions, then mix with crumbled feta. Roll each ball thin, spread filling over half and fold and seal.",
      "Cook the flatbreads in a lightly oiled skillet for two to three minutes per side until spotted brown."
    ]
  },
  {
    "id": "tr-sutlac",
    "name": "Fırın Sütlaç",
    "country": "Türkiye",
    "category": "Dessert",
    "time": "55 min + chilling",
    "description": "Creamy Turkish rice pudding with a burnished top from the broiler.",
    "ingredients": [
      "80 g short-grain rice",
      "250 ml water",
      "800 ml whole milk",
      "90 g sugar",
      "1 tbsp cornstarch",
      "1 tsp vanilla"
    ],
    "steps": [
      "Simmer the rice in the water until soft. Add 750 ml milk and simmer for 15 minutes, stirring regularly.",
      "Whisk the cornstarch into the remaining milk, then stir it into the pudding with the sugar and vanilla. Simmer until lightly thickened.",
      "Divide among ovenproof ramekins and carefully broil until mottled brown. Cool and refrigerate until set."
    ]
  },
  {
    "id": "fr-ratatouille",
    "name": "Ratatouille",
    "country": "France",
    "category": "Vegetarian",
    "time": "55 min",
    "description": "A Provençal stew of aubergine, courgette, peppers and tomatoes.",
    "ingredients": [
      "1 aubergine",
      "2 courgettes",
      "1 red pepper",
      "1 onion",
      "3 garlic cloves",
      "500 g ripe tomatoes",
      "4 tbsp olive oil",
      "Thyme and basil"
    ],
    "steps": [
      "Dice the vegetables. Brown the aubergine and courgettes separately in some of the oil and set aside.",
      "In the same pan, soften the onion and pepper in the remaining oil, add the garlic and then the tomatoes and thyme.",
      "Return the browned vegetables to the pan. Simmer uncovered until tender and thick, about 25 minutes. Add torn basil."
    ]
  },
  {
    "id": "fr-quiche-lorraine",
    "name": "Quiche Lorraine",
    "country": "France",
    "category": "Baking",
    "time": "1 hr 10 min",
    "description": "A savoury custard with bacon baked in a crisp pastry shell.",
    "ingredients": [
      "1 sheet shortcrust pastry",
      "180 g bacon lardons",
      "3 eggs",
      "250 ml heavy cream",
      "100 ml milk",
      "Pinch of nutmeg",
      "Black pepper"
    ],
    "steps": [
      "Line a 23 cm tart tin with the pastry. Chill, then blind-bake at 190°C for 15 minutes with weights and five minutes without.",
      "Brown the bacon and drain it. Whisk the eggs, cream, milk, nutmeg and pepper.",
      "Scatter the bacon in the shell and pour over the custard. Bake at 180°C for 30–35 minutes until the centre is just set."
    ]
  },
  {
    "id": "fr-crepes",
    "name": "French Crêpes",
    "country": "France",
    "category": "Breakfast",
    "time": "40 min",
    "description": "Delicate French pancakes for sweet or savoury fillings.",
    "ingredients": [
      "200 g plain flour",
      "3 eggs",
      "450 ml milk",
      "30 g melted butter",
      "Pinch of salt",
      "Butter for the pan"
    ],
    "steps": [
      "Whisk the eggs into the flour and salt, then gradually whisk in the milk and melted butter. Rest for 15 minutes.",
      "Brush a hot nonstick pan with butter and swirl a small ladle of batter to coat the base.",
      "Cook until the underside is lightly golden, flip briefly and repeat with the remaining batter. Serve with your choice of filling."
    ]
  },
  {
    "id": "es-tortilla",
    "name": "Tortilla Española",
    "country": "Spain",
    "category": "Eggs",
    "time": "45 min",
    "description": "A thick Spanish omelette with soft potatoes and sweet onion.",
    "ingredients": [
      "500 g waxy potatoes",
      "1 onion",
      "5 eggs",
      "120 ml olive oil",
      "Salt"
    ],
    "steps": [
      "Peel and thinly slice the potatoes and onion. Cook gently in the oil until very tender. Drain, reserving a little oil.",
      "Beat the eggs with salt, fold in the warm potatoes and rest for five minutes.",
      "Pour into an oiled 22 cm skillet and cook over medium-low heat until the edge sets. Invert onto a plate, slide back into the skillet and cook the other side until set."
    ]
  },
  {
    "id": "es-gazpacho",
    "name": "Gazpacho",
    "country": "Spain",
    "category": "Soup",
    "time": "20 min + chilling",
    "description": "An Andalusian chilled soup of ripe tomatoes, cucumber and sherry vinegar.",
    "ingredients": [
      "800 g ripe tomatoes",
      "1 small cucumber",
      "1 green pepper",
      "1 garlic clove",
      "40 g day-old bread",
      "3 tbsp olive oil",
      "1½ tbsp sherry vinegar",
      "Salt"
    ],
    "steps": [
      "Soak the bread in cold water for five minutes and squeeze it lightly.",
      "Blend the bread with roughly chopped vegetables, garlic, vinegar and salt until smooth. Blend in the olive oil.",
      "Chill for at least an hour. Taste again for salt and vinegar and serve cold."
    ]
  },
  {
    "id": "es-patatas-bravas",
    "name": "Patatas Bravas",
    "country": "Spain",
    "category": "Sides",
    "time": "45 min",
    "description": "Crisp potatoes dressed with a smoky, spicy paprika sauce.",
    "ingredients": [
      "700 g floury potatoes",
      "3 tbsp olive oil",
      "1 tbsp flour",
      "2 tsp sweet smoked paprika",
      "½ tsp hot paprika",
      "180 ml vegetable stock",
      "1 tsp sherry vinegar",
      "Salt"
    ],
    "steps": [
      "Cut the potatoes into chunks, parboil for seven minutes and drain well. Toss with two tablespoons of oil and roast at 220°C until crisp, about 30 minutes.",
      "For the sauce, heat the remaining oil and stir in the flour. Add both paprikas and slowly whisk in the stock.",
      "Simmer until the sauce coats a spoon, then stir in vinegar and salt. Spoon over the hot potatoes."
    ]
  },
  {
    "id": "cn-mapo-tofu",
    "name": "Mapo Tofu",
    "country": "China",
    "category": "Comfort",
    "time": "30 min",
    "description": "Soft tofu in a spicy Sichuan sauce with fermented bean paste and numbing peppercorn.",
    "ingredients": [
      "450 g soft tofu",
      "120 g ground pork",
      "2 tbsp doubanjiang",
      "2 garlic cloves",
      "1 tsp grated ginger",
      "200 ml stock",
      "1 tsp Sichuan peppercorns, toasted and ground",
      "2 tsp cornstarch",
      "2 spring onions",
      "1 tbsp oil"
    ],
    "steps": [
      "Cut the tofu into cubes and simmer briefly in salted water, then drain. Brown the pork in oil.",
      "Stir in doubanjiang, garlic and ginger until fragrant. Add stock and tofu and gently simmer for five minutes.",
      "Mix the cornstarch with a little cold water and stir it in gently to thicken. Finish with ground Sichuan pepper and sliced spring onions."
    ]
  },
  {
    "id": "cn-scallion-pancakes",
    "name": "Chinese Scallion Pancakes",
    "country": "China",
    "category": "Flatbread",
    "time": "1 hr",
    "description": "Flaky pan-fried flatbreads layered with spring onions.",
    "ingredients": [
      "300 g flour",
      "180 ml hot water",
      "4 spring onions, finely sliced",
      "3 tbsp neutral oil, plus more for frying",
      "½ tsp salt",
      "1 tsp sesame oil"
    ],
    "steps": [
      "Mix the flour and hot water, knead until smooth and rest covered for 25 minutes.",
      "Divide the dough into four. Roll each thin, brush with oil mixed with sesame oil and scatter with salt and spring onions. Roll into a log, coil it and flatten into a round.",
      "Cook in a lightly oiled skillet for three to four minutes per side until golden and crisp."
    ]
  },
  {
    "id": "cn-tomato-eggs",
    "name": "Chinese Tomato and Eggs",
    "country": "China",
    "category": "Eggs",
    "time": "20 min",
    "description": "Soft scrambled eggs folded through a sweet-savoury tomato sauce.",
    "ingredients": [
      "4 eggs",
      "4 ripe tomatoes",
      "2 spring onions",
      "2 tbsp neutral oil",
      "1 tsp sugar",
      "½ tsp salt",
      "2 tbsp water"
    ],
    "steps": [
      "Beat the eggs with a pinch of salt. Scramble gently in half the oil until barely set and transfer to a plate.",
      "Fry the chopped spring onion whites and tomato wedges in the remaining oil. Add sugar, salt and water and simmer until the tomatoes soften.",
      "Fold the eggs back through the tomatoes and warm briefly. Top with the spring onion greens and serve with rice."
    ]
  },
  {
    "id": "kr-bibimbap",
    "name": "Bibimbap",
    "country": "South Korea",
    "category": "Rice bowls",
    "time": "50 min",
    "description": "A Korean rice bowl topped with seasoned vegetables, beef, egg and gochujang.",
    "ingredients": [
      "4 bowls cooked rice",
      "200 g thinly sliced beef",
      "1 carrot",
      "1 courgette",
      "150 g spinach",
      "150 g bean sprouts",
      "4 eggs",
      "3 tbsp gochujang",
      "2 tbsp soy sauce",
      "2 tbsp sesame oil",
      "1 clove garlic"
    ],
    "steps": [
      "Marinate the beef in soy sauce, minced garlic and some sesame oil, then stir-fry. Sauté julienned carrot and courgette separately.",
      "Blanch spinach and bean sprouts separately, drain and season with sesame oil and salt. Fry the eggs.",
      "Arrange beef, vegetables and egg over rice. Add gochujang and mix at the table."
    ]
  },
  {
    "id": "kr-kimchi-fried-rice",
    "name": "Kimchi Fried Rice",
    "country": "South Korea",
    "category": "Rice",
    "time": "20 min",
    "description": "A quick fried rice with ripe kimchi, its brine and a fried egg.",
    "ingredients": [
      "400 g cold cooked rice",
      "180 g ripe cabbage kimchi",
      "3 tbsp kimchi brine",
      "1 tbsp gochujang",
      "1 tbsp neutral oil",
      "2 eggs",
      "1 tsp sesame oil",
      "2 spring onions"
    ],
    "steps": [
      "Chop the kimchi and stir-fry it in neutral oil for three minutes. Add rice, kimchi brine and gochujang and toss over high heat until piping hot.",
      "Stir in sesame oil and most of the sliced spring onions.",
      "Fry the eggs in a separate pan and put one over each bowl of rice. Finish with the remaining spring onion."
    ]
  },
  {
    "id": "kr-tteokbokki",
    "name": "Tteokbokki",
    "country": "South Korea",
    "category": "Street food",
    "time": "30 min",
    "description": "Chewy rice cakes simmered in a sweet, spicy gochujang broth.",
    "ingredients": [
      "400 g cylindrical Korean rice cakes",
      "650 ml anchovy or vegetable stock",
      "3 tbsp gochujang",
      "1 tbsp gochugaru",
      "1 tbsp soy sauce",
      "1 tbsp sugar",
      "150 g Korean fish cake, sliced",
      "2 spring onions"
    ],
    "steps": [
      "Soak refrigerated rice cakes in warm water for 10 minutes and drain. Bring stock to a simmer with gochujang, gochugaru, soy sauce and sugar.",
      "Add the rice cakes and fish cake. Simmer uncovered for 10–15 minutes, stirring gently, until the cakes are soft and the sauce clings to them.",
      "Add sliced spring onions and simmer for one more minute. Serve hot."
    ]
  },
  {
    "id": "th-pad-thai",
    "name": "Pad Thai",
    "country": "Thailand",
    "category": "Noodles",
    "time": "35 min",
    "description": "Tamarind-sweetened stir-fried rice noodles with prawns, sprouts and peanuts.",
    "ingredients": [
      "200 g flat rice noodles",
      "180 g peeled prawns",
      "2 eggs",
      "3 tbsp tamarind concentrate, diluted to taste",
      "2 tbsp fish sauce",
      "2 tbsp palm sugar",
      "2 tbsp neutral oil",
      "120 g bean sprouts",
      "3 garlic chives or spring onions",
      "40 g roasted peanuts",
      "Lime wedges"
    ],
    "steps": [
      "Soak the noodles until pliable, then drain. Stir tamarind, fish sauce and sugar together.",
      "Stir-fry the prawns in oil until just opaque. Push aside, scramble in the eggs, then add noodles and sauce. Toss until the noodles are tender, adding a splash of water if needed.",
      "Fold in the sprouts and chopped chives for one minute. Serve with peanuts and lime."
    ]
  },
  {
    "id": "th-tom-yum-goong",
    "name": "Tom Yum Goong",
    "country": "Thailand",
    "category": "Soup",
    "time": "30 min",
    "description": "Hot-and-sour prawn soup scented with lemongrass, galangal and makrut lime leaves.",
    "ingredients": [
      "350 g raw prawns",
      "850 ml seafood or chicken stock",
      "2 lemongrass stalks",
      "5 slices galangal",
      "4 makrut lime leaves",
      "2 bird’s-eye chiles",
      "150 g mushrooms",
      "2 tbsp fish sauce",
      "3 tbsp lime juice",
      "Cilantro"
    ],
    "steps": [
      "Bruise the lemongrass and tear the lime leaves. Simmer them with galangal and sliced chiles in the stock for ten minutes.",
      "Add the mushrooms and cook for three minutes, then add prawns and simmer until opaque and cooked through.",
      "Remove from the heat, stir in the fish sauce and lime juice and taste for balance. Top with cilantro."
    ]
  },
  {
    "id": "th-mango-sticky-rice",
    "name": "Mango Sticky Rice",
    "country": "Thailand",
    "category": "Dessert",
    "time": "40 min + soaking",
    "description": "Sweet coconut sticky rice served with slices of ripe mango.",
    "ingredients": [
      "200 g glutinous rice",
      "250 ml coconut milk",
      "55 g sugar",
      "½ tsp fine salt",
      "2 ripe mangoes",
      "1 tbsp toasted sesame seeds"
    ],
    "steps": [
      "Soak the rice in water for at least four hours. Drain and steam in a lined basket until translucent and tender, about 25 minutes.",
      "Warm the coconut milk with the sugar and salt. Reserve 80 ml and pour the rest over the hot rice. Cover and rest for 15 minutes.",
      "Serve the rice with sliced mango, a spoonful of the reserved coconut sauce and sesame seeds."
    ]
  },
  {
    "id": "vn-goi-cuon",
    "name": "Gỏi Cuốn",
    "country": "Vietnam",
    "category": "Fresh rolls",
    "time": "35 min",
    "description": "Fresh rice-paper rolls filled with prawns, noodles, herbs and lettuce.",
    "ingredients": [
      "12 rice-paper wrappers",
      "100 g rice vermicelli",
      "250 g cooked peeled prawns",
      "1 lettuce heart",
      "½ cucumber",
      "Mint and Thai basil",
      "3 tbsp hoisin sauce",
      "2 tbsp peanut butter",
      "3 tbsp warm water"
    ],
    "steps": [
      "Cook and cool the vermicelli. Halve the prawns lengthwise, slice the cucumber into sticks and wash and dry the herbs.",
      "Dip a wrapper briefly in warm water. Layer lettuce, noodles, cucumber, herbs and prawns, then fold the sides in and roll tightly. Repeat.",
      "Whisk hoisin and peanut butter with warm water and serve as a dip."
    ]
  },
  {
    "id": "vn-banh-mi",
    "name": "Bánh Mì with Grilled Pork",
    "country": "Vietnam",
    "category": "Sandwiches",
    "time": "35 min + marinating",
    "description": "A crisp baguette stuffed with lemongrass pork, quick pickles and herbs.",
    "ingredients": [
      "450 g thinly sliced pork shoulder",
      "1 stalk lemongrass, finely minced",
      "2 tbsp fish sauce",
      "1 tbsp sugar",
      "1 garlic clove",
      "1 carrot",
      "150 g daikon",
      "80 ml rice vinegar",
      "80 ml water",
      "2 baguette rolls",
      "Mayonnaise, cucumber, cilantro and sliced chile"
    ],
    "steps": [
      "Marinate the pork with lemongrass, fish sauce, half the sugar and minced garlic for 30 minutes in the fridge.",
      "Julienne the carrot and daikon. Toss with rice vinegar, water, remaining sugar and a pinch of salt while the pork marinates.",
      "Sear the pork on a hot grill or skillet until browned and at least 63°C, then rest for three minutes. Split warmed rolls and fill with mayonnaise, pork, drained pickles, cucumber, cilantro and chile."
    ]
  },
  {
    "id": "vn-bun-cha",
    "name": "Bún Chả",
    "country": "Vietnam",
    "category": "Noodles",
    "time": "55 min",
    "description": "Hanoi-style grilled pork patties with rice noodles, herbs and a sweet-sour dipping broth.",
    "ingredients": [
      "450 g ground pork",
      "2 shallots",
      "1 garlic clove",
      "4 tbsp fish sauce",
      "2 tbsp sugar",
      "2 tbsp lime juice",
      "150 ml water",
      "200 g rice vermicelli",
      "1 carrot",
      "Lettuce, mint and cilantro"
    ],
    "steps": [
      "Mix the pork with chopped shallots, garlic, one tablespoon of fish sauce and half the sugar. Shape into small patties.",
      "Cook the vermicelli and rinse it under cold water. Dissolve the remaining sugar in warm water, add the remaining fish sauce and lime juice, and add thin carrot slices.",
      "Grill the patties until charred and cooked to 71°C. Serve with the dipping broth, noodles, lettuce and herbs."
    ]
  },
  {
    "id": "ma-chicken-tagine",
    "name": "Chicken Tagine with Preserved Lemon",
    "country": "Morocco",
    "category": "Comfort",
    "time": "1 hr 10 min",
    "description": "Slow-braised chicken with green olives and the bright tang of preserved lemon.",
    "ingredients": [
      "750 g bone-in chicken thighs",
      "1 onion",
      "3 garlic cloves",
      "2 tbsp olive oil",
      "1 tsp each ground ginger and turmeric",
      "Pinch of saffron",
      "200 ml chicken stock",
      "1 preserved lemon",
      "100 g green olives",
      "Cilantro"
    ],
    "steps": [
      "Brown the chicken in oil in a heavy covered pan. Set aside and soften the sliced onion in the same pan.",
      "Stir in minced garlic and spices, return the chicken, add stock, cover and simmer until tender and at least 74°C, about 35 minutes.",
      "Add strips of preserved lemon peel and the olives and simmer uncovered for five minutes. Finish with cilantro."
    ]
  },
  {
    "id": "ma-harira",
    "name": "Harira",
    "country": "Morocco",
    "category": "Soup",
    "time": "1 hr",
    "description": "A tomato, lentil and chickpea soup fragrant with herbs and warm spices.",
    "ingredients": [
      "1 onion",
      "2 celery stalks",
      "2 tbsp olive oil",
      "1 tsp each ground ginger and turmeric",
      "½ tsp cinnamon",
      "400 g crushed tomatoes",
      "100 g brown lentils",
      "1 can chickpeas, drained",
      "1.2 litres vegetable stock",
      "35 g fine vermicelli",
      "Cilantro, parsley and lemon"
    ],
    "steps": [
      "Finely chop the onion and celery and soften them in oil. Add the spices and stir briefly, then add tomatoes, lentils and stock.",
      "Simmer until the lentils are tender, about 30 minutes. Add chickpeas and vermicelli and cook until the pasta is soft.",
      "Stir in chopped cilantro and parsley and season with salt, pepper and lemon juice."
    ]
  },
  {
    "id": "tn-shakshouka",
    "name": "Shakshouka",
    "country": "Tunisia",
    "category": "Eggs",
    "time": "35 min",
    "description": "Eggs simmered in a tomato and pepper sauce with a spoonful of harissa.",
    "ingredients": [
      "4 eggs",
      "1 onion",
      "1 red pepper",
      "2 garlic cloves",
      "2 tbsp olive oil",
      "1 tbsp harissa",
      "1 tsp ground cumin",
      "400 g crushed tomatoes",
      "Parsley and crusty bread"
    ],
    "steps": [
      "Dice the onion and pepper and soften in oil. Stir in minced garlic, harissa and cumin for one minute.",
      "Add the tomatoes and salt, then simmer uncovered until thick enough to hold a well, 12–15 minutes.",
      "Make four wells, crack an egg into each and cover until the whites are set. Scatter over parsley and serve with bread."
    ]
  },
  {
    "id": "tn-lablabi",
    "name": "Lablabi",
    "country": "Tunisia",
    "category": "Soup",
    "time": "40 min",
    "description": "A chickpea soup ladled over torn bread with harissa, cumin and lemon.",
    "ingredients": [
      "2 cans chickpeas, drained",
      "850 ml water",
      "3 garlic cloves",
      "2 tsp ground cumin",
      "1–2 tbsp harissa",
      "250 g day-old bread",
      "1 lemon",
      "3 tbsp olive oil",
      "2 eggs, optional"
    ],
    "steps": [
      "Simmer the chickpeas with crushed garlic, half the cumin and water until very tender, about 25 minutes. Salt to taste.",
      "Tear the bread into bowls. Add harissa and the remaining cumin, then ladle in chickpeas and hot broth.",
      "Finish with lemon juice and olive oil. If using eggs, poach them separately and add one to each serving."
    ]
  },
  {
    "id": "lb-tabbouleh",
    "name": "Tabbouleh",
    "country": "Lebanon",
    "category": "Salad",
    "time": "25 min",
    "description": "A parsley-heavy salad with mint, tomatoes and a little fine bulgur.",
    "ingredients": [
      "45 g fine bulgur",
      "2 bunches flat-leaf parsley",
      "1 small bunch mint",
      "3 ripe tomatoes",
      "3 spring onions",
      "3 tbsp lemon juice",
      "4 tbsp olive oil",
      "Salt"
    ],
    "steps": [
      "Soak the bulgur in warm water for ten minutes, then drain and squeeze it dry.",
      "Wash and dry the herbs well. Finely chop parsley and mint, dice the tomatoes and slice the spring onions.",
      "Toss everything with lemon juice, olive oil and salt just before serving."
    ]
  },
  {
    "id": "lb-mujadara",
    "name": "Mujadara",
    "country": "Lebanon",
    "category": "Vegetarian",
    "time": "55 min",
    "description": "Lentils and rice with a generous topping of deeply browned onions.",
    "ingredients": [
      "180 g brown or green lentils",
      "150 g basmati rice",
      "3 onions, thinly sliced",
      "4 tbsp olive oil",
      "1 tsp ground cumin",
      "750 ml water",
      "Salt and pepper"
    ],
    "steps": [
      "Simmer the lentils in the water for 15 minutes. Add the rinsed rice, cumin and salt, then cover and simmer until tender. Rest off the heat for 10 minutes.",
      "Meanwhile, slowly fry the sliced onions in olive oil, stirring often, until deep golden.",
      "Fluff the lentils and rice, fold in half the onions and pile the rest on top."
    ]
  },
  {
    "id": "de-kasespatzle",
    "name": "Käsespätzle",
    "country": "Germany",
    "category": "Comfort",
    "time": "50 min",
    "description": "Tender egg noodles layered with Alpine cheese and browned onions.",
    "ingredients": [
      "300 g plain flour",
      "3 eggs",
      "150 ml water",
      "½ tsp salt",
      "200 g grated Bergkäse or Emmental",
      "2 onions",
      "30 g butter"
    ],
    "steps": [
      "Beat flour, eggs, water and salt into a thick, elastic batter. Rest for ten minutes. Slice and brown the onions slowly in butter.",
      "Press the batter through a spätzle maker or the holes of a sturdy colander into simmering salted water. Scoop out each batch once it floats.",
      "Layer hot spätzle and grated cheese in a warm serving dish until melted. Top with the onions."
    ]
  },
  {
    "id": "de-kartoffelpuffer",
    "name": "Kartoffelpuffer",
    "country": "Germany",
    "category": "Sides",
    "time": "35 min",
    "description": "Shredded potato pancakes fried until crisp, often served with applesauce.",
    "ingredients": [
      "700 g floury potatoes",
      "1 small onion",
      "1 egg",
      "2 tbsp flour",
      "¾ tsp salt",
      "Neutral oil for frying",
      "Applesauce"
    ],
    "steps": [
      "Grate the potatoes and onion, then squeeze them dry in a clean towel. Stir in the egg, flour and salt.",
      "Heat a thin layer of oil in a skillet. Spoon in portions and flatten them into thin pancakes.",
      "Fry for three to four minutes per side until deep golden. Drain briefly and serve hot with applesauce."
    ]
  },
  {
    "id": "us-mac-and-cheese",
    "name": "Baked Macaroni and Cheese",
    "country": "United States",
    "category": "Comfort",
    "time": "45 min",
    "description": "Elbow macaroni in a sharp cheddar sauce with a crisp crumb topping.",
    "ingredients": [
      "250 g elbow macaroni",
      "35 g butter",
      "35 g flour",
      "500 ml milk",
      "225 g sharp cheddar, grated",
      "1 tsp Dijon mustard",
      "45 g breadcrumbs",
      "1 tbsp melted butter"
    ],
    "steps": [
      "Cook the macaroni until just shy of al dente and drain. Heat the oven to 190°C.",
      "Melt the butter, whisk in flour for one minute, then slowly whisk in milk. Simmer until thick, then remove from heat and add cheddar and mustard.",
      "Fold in the macaroni and transfer to a baking dish. Toss crumbs with melted butter, scatter over the top and bake for 20 minutes."
    ]
  },
  {
    "id": "us-buttermilk-pancakes",
    "name": "Buttermilk Pancakes",
    "country": "United States",
    "category": "Breakfast",
    "time": "25 min",
    "description": "Fluffy American pancakes with a tangy batter, ready for maple syrup.",
    "ingredients": [
      "200 g plain flour",
      "1 tbsp sugar",
      "2 tsp baking powder",
      "½ tsp baking soda",
      "½ tsp salt",
      "300 ml buttermilk",
      "1 egg",
      "30 g melted butter",
      "Maple syrup"
    ],
    "steps": [
      "Whisk flour, sugar, baking powder, baking soda and salt together. Mix buttermilk, egg and butter separately.",
      "Fold wet ingredients into dry just until combined. Let the batter rest for five minutes.",
      "Pour small rounds onto a buttered skillet. Flip when bubbles form and the edges set, then cook the other side until golden. Serve with maple syrup."
    ]
  },
  {
    "id": "br-pao-de-queijo",
    "name": "Pão de Queijo",
    "country": "Brazil",
    "category": "Baking",
    "time": "40 min",
    "description": "Chewy, naturally gluten-free Brazilian cheese rolls made with tapioca starch.",
    "ingredients": [
      "250 g tapioca starch",
      "120 ml milk",
      "50 ml neutral oil",
      "½ tsp salt",
      "1 egg",
      "120 g finely grated Parmesan or queijo Minas padrão"
    ],
    "steps": [
      "Heat the oven to 190°C. Bring milk, oil and salt just to a boil and pour over the tapioca starch. Stir and let cool until warm.",
      "Work in the egg and grated cheese until evenly combined. With lightly oiled hands, roll the dough into small balls.",
      "Space the balls on a lined tray and bake for 20–25 minutes until puffed and lightly golden."
    ]
  },
  {
    "id": "br-brigadeiro",
    "name": "Brigadeiros",
    "country": "Brazil",
    "category": "Dessert",
    "time": "30 min + chilling",
    "description": "Chocolate and condensed-milk truffles rolled in chocolate sprinkles.",
    "ingredients": [
      "1 can sweetened condensed milk (395 g)",
      "2 tbsp cocoa powder",
      "20 g butter",
      "80 g chocolate sprinkles"
    ],
    "steps": [
      "Stir the condensed milk, sifted cocoa and butter together in a heavy saucepan.",
      "Cook on medium-low heat, stirring constantly, until the mixture pulls away from the bottom, about 10–15 minutes. Transfer to a greased plate and cool completely.",
      "With buttered hands, roll into bite-size balls and coat in chocolate sprinkles."
    ]
  },
  {
    "id": "pe-lomo-saltado",
    "name": "Lomo Saltado",
    "country": "Peru",
    "category": "Comfort",
    "time": "40 min",
    "description": "A quick beef stir-fry with tomatoes, red onions and fries, served over rice.",
    "ingredients": [
      "450 g sirloin steak",
      "1 red onion",
      "2 firm tomatoes",
      "1 ají amarillo or 1 tbsp ají amarillo paste",
      "3 tbsp soy sauce",
      "2 tbsp red-wine vinegar",
      "2 tbsp neutral oil",
      "300 g cooked fries",
      "Cooked rice and cilantro"
    ],
    "steps": [
      "Slice the steak into strips, the onion and tomatoes into wedges and the chile into strips.",
      "Sear the beef in hot oil in batches, then return it to the pan with the onion and chile. Stir-fry briefly and add the tomatoes, soy and vinegar.",
      "Toss with the hot fries just before serving. Finish with cilantro and serve with rice."
    ]
  },
  {
    "id": "pe-papas-huancaina",
    "name": "Papa a la Huancaína",
    "country": "Peru",
    "category": "Sides",
    "time": "35 min",
    "description": "Boiled potatoes dressed in a creamy yellow chile and queso fresco sauce.",
    "ingredients": [
      "650 g yellow potatoes",
      "150 g queso fresco",
      "120 ml evaporated milk",
      "2 tbsp ají amarillo paste",
      "4 plain crackers",
      "1 tbsp neutral oil",
      "2 hard-boiled eggs",
      "Black olives and lettuce"
    ],
    "steps": [
      "Boil the potatoes until tender, let cool slightly, then peel and slice.",
      "Blend queso fresco, evaporated milk, chile paste, crackers and oil until smooth. Thin with a little more milk if needed and taste for salt.",
      "Arrange the potatoes on lettuce, spoon over the sauce and serve with hard-boiled eggs and black olives."
    ]
  },
  {
    "id": "pt-caldo-verde",
    "name": "Caldo Verde",
    "country": "Portugal",
    "category": "Soup",
    "time": "45 min",
    "description": "A silky potato soup with finely shredded greens and sliced chouriço.",
    "ingredients": [
      "600 g floury potatoes",
      "1 onion",
      "2 garlic cloves",
      "1.2 litres water",
      "3 tbsp olive oil",
      "200 g collard greens or kale",
      "120 g Portuguese chouriço"
    ],
    "steps": [
      "Peel and chop the potatoes. Simmer with chopped onion, garlic and water until tender, then blend until smooth.",
      "Remove the tough stems from the greens and slice the leaves very finely. Add to the soup and simmer for five minutes.",
      "Brown the sliced chouriço separately. Stir it into the soup and finish with olive oil and salt."
    ]
  },
  {
    "id": "pt-bacalhau-a-bras",
    "name": "Bacalhau à Brás",
    "country": "Portugal",
    "category": "Seafood",
    "time": "40 min + soaking",
    "description": "Shredded salt cod folded through crisp potato sticks, soft eggs and onion.",
    "ingredients": [
      "350 g salt cod, soaked until desalted",
      "500 g potatoes",
      "1 onion",
      "2 garlic cloves",
      "5 eggs",
      "Olive oil",
      "Black olives and parsley"
    ],
    "steps": [
      "Drain the soaked cod, poach gently until it flakes, then remove skin and bones. Cut the potatoes into fine sticks, pat dry and fry in oil until crisp.",
      "Soften thinly sliced onion and minced garlic in two tablespoons of oil. Add flaked cod and most of the potato sticks.",
      "Reduce the heat, add beaten eggs and stir gently until softly set. Finish with the remaining potato sticks, olives and parsley."
    ]
  },
  {
    "id": "et-shiro",
    "name": "Shiro Wat",
    "country": "Ethiopia",
    "category": "Vegetarian",
    "time": "35 min",
    "description": "A smooth chickpea-flour stew with berbere and slow-cooked onion.",
    "ingredients": [
      "1 large onion",
      "3 garlic cloves",
      "1 small tomato",
      "3 tbsp neutral oil",
      "1 tbsp berbere",
      "100 g chickpea flour",
      "550 ml warm water",
      "Salt",
      "Injera for serving"
    ],
    "steps": [
      "Finely chop the onion and cook in a dry pan until it softens. Add oil, minced garlic, grated tomato and berbere and cook for five minutes.",
      "Whisk the chickpea flour into warm water until smooth and pour it into the pan, stirring continuously.",
      "Simmer gently for 15–20 minutes, stirring often, until smooth and thick. Season with salt and serve with injera."
    ]
  },
  {
    "id": "et-misir-wot",
    "name": "Misir Wot",
    "country": "Ethiopia",
    "category": "Vegetarian",
    "time": "50 min",
    "description": "Red lentils simmered with berbere, tomato and slowly softened onion.",
    "ingredients": [
      "200 g red lentils",
      "2 onions, finely chopped",
      "3 tbsp neutral oil or niter kibbeh",
      "3 garlic cloves",
      "1 tbsp grated ginger",
      "1–2 tbsp berbere",
      "1 tbsp tomato paste",
      "650 ml water"
    ],
    "steps": [
      "Cook the onion gently in the oil for about 15 minutes until very soft. Add minced garlic, ginger, berbere and tomato paste and stir for a minute.",
      "Rinse the lentils and add them with the water. Simmer until the lentils break down, about 25 minutes, stirring occasionally.",
      "Season with salt and simmer a little longer if needed for a thick, spoonable stew. Serve with injera or rice."
    ]
  },
  {
    "id": "id-nasi-goreng",
    "name": "Nasi Goreng",
    "country": "Indonesia",
    "category": "Rice",
    "time": "25 min",
    "description": "Fried rice with sweet soy sauce, shallots, chile and a fried egg.",
    "ingredients": [
      "400 g chilled cooked rice",
      "3 shallots",
      "2 garlic cloves",
      "1 red chile",
      "½ tsp shrimp paste, optional",
      "2 tbsp neutral oil",
      "2 tbsp kecap manis",
      "1 tsp soy sauce",
      "2 eggs",
      "Cucumber and tomato"
    ],
    "steps": [
      "Pound or finely chop the shallots, garlic, chile and shrimp paste. Fry in oil until fragrant.",
      "Add the rice and toss over high heat with kecap manis and soy sauce until piping hot.",
      "Fry the eggs in a separate pan. Serve the rice topped with eggs and accompanied by sliced cucumber and tomato."
    ]
  },
  {
    "id": "id-gado-gado",
    "name": "Gado-Gado",
    "country": "Indonesia",
    "category": "Salad",
    "time": "45 min",
    "description": "Blanched vegetables, tofu and eggs dressed with a sweet-spicy peanut sauce.",
    "ingredients": [
      "250 g firm tofu",
      "2 eggs",
      "250 g potatoes",
      "150 g green beans",
      "150 g bean sprouts",
      "½ cucumber",
      "100 g smooth peanut butter",
      "2 tbsp kecap manis",
      "1 tbsp tamarind paste",
      "1 red chile",
      "120 ml warm water",
      "Oil"
    ],
    "steps": [
      "Boil the potatoes and hard-boil the eggs. Briefly blanch the beans and sprouts, drain and cool. Pan-fry cubed tofu until golden.",
      "Whisk peanut butter with kecap manis, tamarind, minced chile and enough warm water to make a pourable sauce.",
      "Arrange potatoes, beans, sprouts, sliced cucumber, tofu and egg quarters on a platter. Spoon over the peanut sauce."
    ]
  },
  {
    "id": "ph-chicken-adobo",
    "name": "Filipino Chicken Adobo",
    "country": "Philippines",
    "category": "Comfort",
    "time": "55 min",
    "description": "Chicken thighs braised in soy sauce, vinegar, garlic and bay leaves.",
    "ingredients": [
      "750 g chicken thighs",
      "80 ml cane or rice vinegar",
      "60 ml soy sauce",
      "120 ml water",
      "6 garlic cloves",
      "2 bay leaves",
      "1 tsp whole black peppercorns",
      "1 tbsp oil"
    ],
    "steps": [
      "Brown the chicken in oil. Add crushed garlic, vinegar, soy, water, bay leaves and peppercorns and bring to a boil.",
      "Cover and simmer gently for 25–30 minutes until the chicken is tender and at least 74°C.",
      "Uncover and reduce the sauce until it lightly coats the chicken. Serve with rice."
    ]
  },
  {
    "id": "ph-tortang-talong",
    "name": "Tortang Talong",
    "country": "Philippines",
    "category": "Eggs",
    "time": "35 min",
    "description": "Roasted aubergines flattened and pan-fried in seasoned egg.",
    "ingredients": [
      "2 long aubergines",
      "3 eggs",
      "2 tbsp neutral oil",
      "½ tsp salt",
      "Black pepper",
      "Banana ketchup or vinegar, to serve"
    ],
    "steps": [
      "Broil or grill the whole aubergines, turning until the skin chars and the flesh is soft. Cool briefly and peel, keeping the stems attached.",
      "Flatten each aubergine with a fork. Beat the eggs with salt and pepper and dip the flattened aubergines in the egg.",
      "Fry in hot oil for two to three minutes on each side until golden and the egg is set. Serve with banana ketchup or vinegar."
    ]
  },
  {
    "id": "ge-adjaruli-khachapuri",
    "name": "Adjaruli Khachapuri",
    "country": "Georgia",
    "category": "Baking",
    "time": "1 hr 40 min",
    "description": "Boat-shaped Georgian bread with molten cheese, an egg and a pat of butter.",
    "ingredients": [
      "320 g bread flour",
      "200 ml warm water",
      "5 g instant yeast",
      "1 tsp sugar",
      "1 tsp salt",
      "1 tbsp oil",
      "240 g sulguni or low-moisture mozzarella",
      "120 g feta",
      "2 eggs",
      "25 g butter"
    ],
    "steps": [
      "Knead flour, water, yeast, sugar, salt and oil into a smooth dough. Cover and rise until doubled.",
      "Divide the dough in two, roll into ovals and roll the long sides inward, pinching the ends into boats. Fill the centres with the mixed cheeses and bake at 230°C for 14–16 minutes.",
      "Make a well in the hot cheese, crack an egg into each and return to the oven until the whites are set. Add butter and serve hot."
    ]
  },
  {
    "id": "ge-lobio",
    "name": "Lobio",
    "country": "Georgia",
    "category": "Vegetarian",
    "time": "45 min",
    "description": "Georgian kidney beans with coriander, garlic, walnuts and tart vinegar.",
    "ingredients": [
      "2 cans red kidney beans, drained",
      "1 onion",
      "2 garlic cloves",
      "2 tbsp oil",
      "60 g walnuts",
      "1 tsp ground coriander",
      "200 ml water",
      "1 tbsp red-wine vinegar",
      "Fresh cilantro"
    ],
    "steps": [
      "Soften finely chopped onion in oil. Add the garlic and ground coriander and stir for a minute.",
      "Add the beans and water and simmer for 20 minutes. Mash some of the beans to thicken the pot.",
      "Stir in finely chopped walnuts, vinegar and cilantro. Season with salt and serve warm."
    ]
  },
  {
    "id": "tw-lu-rou-fan",
    "name": "Lu Rou Fan",
    "country": "Taiwan",
    "category": "Rice bowls",
    "time": "1 hr 20 min",
    "description": "Pork belly slowly braised with fried shallots, soy and five-spice, spooned over rice.",
    "ingredients": [
      "500 g skinless pork belly",
      "5 shallots",
      "1 tbsp neutral oil",
      "3 tbsp light soy sauce",
      "1 tbsp dark soy sauce",
      "2 tbsp rice wine",
      "1 tbsp rock sugar",
      "½ tsp five-spice powder",
      "450 ml water",
      "Cooked rice"
    ],
    "steps": [
      "Dice the pork belly finely. Thinly slice and fry the shallots in oil until golden, then scoop them out.",
      "Brown the pork in the same pan. Add the fried shallots, both soy sauces, rice wine, sugar, five-spice and water.",
      "Simmer gently for about an hour until the pork is tender and the sauce is glossy. Serve over rice."
    ]
  }
];
