const christmasRecipes = [
  {
    id: 'christmas-gingerbread', name: 'Christmas Gingerbread Stars', handle: '@leo.sundaytable',
    country: 'England', category: 'Dessert', time: '50 min plus chilling', tags: ['Christmas', 'Baking'],
    description: 'Ginger and cinnamon biscuits with a simple lemon icing.',
    ingredients: ['250 g plain flour', '2 tsp ground ginger', '1 tsp cinnamon', '½ tsp baking soda', '100 g butter', '90 g brown sugar', '60 g golden syrup', '100 g icing sugar', '2–3 tsp lemon juice'],
    steps: [
      'Mix the flour, spices and baking soda. Rub in the butter, then stir in the brown sugar and golden syrup to form a dough.',
      'Chill for 30 minutes. Roll to 5 mm thick, cut out stars and transfer to a lined baking tray.',
      'Bake at 175°C for 10–12 minutes and let cool. Mix the icing sugar with enough lemon juice to pipe and decorate the stars.'
    ]
  },
  {
    id: 'christmas-salmon', name: 'Christmas Salmon with Orange and Dill', handle: '@luanathome',
    country: 'Albania', category: 'Seafood', time: '30 min', tags: ['Christmas', 'Seafood'],
    description: 'Roasted salmon with orange slices, fresh dill and a spoonful of capers.',
    ingredients: ['4 salmon fillets', '1 orange', '1 tbsp olive oil', '1 tbsp capers', 'Fresh dill', 'Salt and pepper'],
    steps: [
      'Heat the oven to 200°C. Slice half of the orange and juice the other half.',
      'Arrange the salmon on a lined baking tray. Drizzle with olive oil and the orange juice, then season and lay the orange slices over the fish.',
      'Roast until the thickest part reaches 63°C. Scatter over the dill and capers before serving.'
    ]
  },
  {
    id: 'christmas-panettone-pudding', name: 'Orange and Panettone Pudding', handle: '@giulia.mescola',
    country: 'Italy', category: 'Dessert', time: '55 min', tags: ['Christmas', 'Baking'],
    description: 'A warm custard pudding made with leftover panettone and orange zest.',
    ingredients: ['400 g panettone', '3 eggs', '400 ml milk', '100 ml cream', '35 g sugar', 'Zest of 1 orange', 'Butter for the dish'],
    steps: [
      'Heat the oven to 170°C. Cut the panettone into thick slices and arrange in a buttered baking dish.',
      'Whisk together the eggs, milk, cream, sugar and orange zest. Pour over the slices and let them soak for 10 minutes.',
      'Bake for 35–40 minutes until the custard is set and the top is golden. Rest for 5 minutes before serving.'
    ]
  },
  {
    id: 'christmas-hot-chocolate', name: 'Mexican Cinnamon Hot Chocolate', handle: '@dani.enlacocina',
    country: 'Mexico', category: 'Drinks', time: '15 min', tags: ['Christmas', 'Chocolate'],
    description: 'Dark chocolate whisked into warm cinnamon milk until frothy.',
    ingredients: ['500 ml milk', '80 g dark chocolate', '1 cinnamon stick', '1 tsp vanilla extract', 'Sugar to taste'],
    steps: [
      'Warm the milk with the cinnamon stick over medium-low heat and let it steep for 5 minutes.',
      'Remove the cinnamon stick. Chop in the chocolate, whisk until melted and add vanilla and sugar to taste.',
      'Whisk briskly until frothy and pour into two mugs.'
    ]
  },
  {
    id: 'christmas-turkey-pilaf', name: 'Christmas Roast Turkey with Pilaf', handle: '@era.cooks',
    country: 'Albania', category: 'Main Course', time: '3 hr 30 min', tags: ['Christmas', 'Roast'],
    description: 'A holiday centerpiece with lemon, herbs and rice pilaf served on the side.',
    ingredients: ['1 unstuffed turkey (about 4 kg)', '80 g softened butter', '1 lemon', '1 onion', 'Fresh thyme', '300 g long-grain rice', '600 ml chicken stock', 'Salt and pepper'],
    steps: [
      'Heat the oven to 165°C. Pat the turkey dry, rub it with most of the butter and season all over. Put the lemon, half the onion and the thyme in the cavity.',
      'Roast breast-side up until the thickest part of the breast, innermost thigh and innermost wing all reach 74°C. Let the turkey rest before carving.',
      'Dice the remaining onion and soften it in the leftover butter. Stir in the rice, add the stock and simmer covered until the rice is tender. Fluff with a fork and serve alongside the turkey.'
    ]
  },
  {
    id: 'christmas-yule-log', name: 'Chocolate Yule Log', handle: '@giulia.mescola',
    country: 'France', category: 'Dessert', time: '1 hr plus cooling', tags: ['Christmas', 'Baking', 'Chocolate'],
    description: 'A cocoa sponge rolled around vanilla cream and frosted with dark chocolate ganache.',
    ingredients: ['4 eggs', '100 g caster sugar', '75 g plain flour', '25 g cocoa powder', '300 ml whipping cream', '150 g dark chocolate', '1 tsp vanilla extract', '1 tbsp icing sugar'],
    steps: [
      'Heat the oven to 190°C and line a 25 × 35 cm baking tin. Whisk the eggs and caster sugar until thick, then fold in the sifted flour and cocoa.',
      'Spread the batter in the tin and bake for 10–12 minutes. Turn onto clean baking paper, peel away the lining, then roll the sponge up with the fresh paper and let it cool.',
      'Whip half the cream with the vanilla and icing sugar. Unroll the sponge, spread the cream over it and roll it up again.',
      'Warm the remaining cream and pour it over the chopped chocolate. Stir until smooth, cool until spreadable and frost the roll. Drag a fork through the ganache to create a bark pattern.'
    ]
  },
  {
    id: 'christmas-mince-pies', name: 'Star-Topped Christmas Mince Pies', handle: '@leo.sundaytable',
    country: 'England', category: 'Dessert', time: '45 min', tags: ['Christmas', 'Baking'],
    description: 'Buttery little pies filled with spiced fruit mincemeat and topped with pastry stars.',
    ingredients: ['350 g shortcrust pastry', '300 g fruit mincemeat', '1 orange', '1 egg', 'Icing sugar for dusting'],
    steps: [
      'Heat the oven to 190°C. Roll out the pastry and cut out 12 rounds to line a muffin tin. Use the scraps to cut 12 small stars.',
      'Stir orange zest into the mincemeat. Spoon a little into each pastry case and top with a star. Brush the stars with beaten egg.',
      'Bake for 18–22 minutes until golden. Cool briefly in the tin before transferring to a rack. Dust with icing sugar.'
    ]
  },
  {
    id: 'christmas-melomakarona', name: 'Melomakarona Honey Cookies', handle: '@mirasofra',
    country: 'Greece', category: 'Dessert', time: '55 min', tags: ['Christmas', 'Baking', 'Honey'],
    description: 'Greek Christmas cookies scented with orange and cinnamon, dipped in honey syrup and sprinkled with walnuts.',
    ingredients: ['350 g plain flour', '1 tsp baking powder', '1 tsp cinnamon', '120 ml olive oil', '100 ml orange juice', 'Zest of 1 orange', '50 g sugar for the dough', '120 g sugar for the syrup', '150 ml water', '100 g honey', '70 g chopped walnuts'],
    steps: [
      'Simmer the syrup sugar and water for 5 minutes. Take off the heat, stir in the honey and let the syrup cool.',
      'Heat the oven to 175°C. Mix the oil, orange juice, zest and dough sugar. Fold in the flour, baking powder and cinnamon just until the dough comes together.',
      'Shape into small ovals and bake on a lined tray for 22–26 minutes until golden. Dip the warm cookies briefly in the cooled syrup and scatter with walnuts.'
    ]
  }
];
