const foodGlobeOwner = { id: 'arber', name: 'Arber Xhabija', handle: '@arber.eats', avatar: 'AX', tone: 'ginger' };

const communityMembers = [
  { id: 'renis', name: 'Renis Gerbeti', handle: '@chef.renis', avatar: 'RG', tone: 'olive', followers: 28400, influencer: true, bio: 'Albanian home cooking, from the oven to the Sunday table.' },
  { id: 'era', name: 'Era Kelmendi', handle: '@era.cooks', avatar: 'EK', tone: 'berry', followers: 21800, influencer: true, countries: ['Kosovo', 'Albania'], bio: 'Recipes I grew up with in Kosovo, plus whatever is simmering today.' },
  { id: 'mira', name: 'Mira Dervishi', handle: '@mirasofra', avatar: 'MD', tone: 'olive', followers: 16400, influencer: true, countries: ['Albania', 'Greece', 'Türkiye'], bio: 'Greens, herbs and a full table.' },
  { id: 'luan', name: 'Luan Hoxha', handle: '@luanathome', avatar: 'LH', tone: 'ocean', followers: 12900, influencer: true, countries: ['Albania', 'Georgia'], bio: 'Fish, family recipes and weekend cooking.' },
  { id: 'giulia', name: 'Giulia Rinaldi', handle: '@giulia.mescola', avatar: 'GR', tone: 'ginger', followers: 37200, influencer: true, countries: ['Italy', 'France'], bio: 'Pasta, risotto and something sweet with the coffee.' },
  { id: 'daniela', name: 'Daniela Solís', handle: '@dani.enlacocina', avatar: 'DS', tone: 'berry', followers: 41300, influencer: true, countries: ['Mexico', 'Peru'], bio: 'Chiles, corn and a very well-seasoned skillet.' },
  { id: 'haru', name: 'Haru Takeda', handle: '@haru.ricebowl', avatar: 'HT', tone: 'ocean', followers: 25600, influencer: true, countries: ['Japan', 'Taiwan'], bio: 'Rice bowls for two and easy weekday lunches.' },
  { id: 'anika', name: 'Anika Rao', handle: '@anika.tadka', avatar: 'AR', tone: 'ginger', followers: 33100, influencer: true, countries: ['India', 'Ethiopia'], bio: 'A pantry full of lentils and a tin of spices.' },
  { id: 'ines', name: 'Inês Moura', handle: '@ines.apetisca', avatar: 'IM', tone: 'olive', followers: 15200, influencer: true, countries: ['Portugal', 'Brazil', 'Spain'], bio: 'A little something to share at the table.' },
  { id: 'leo', name: 'Leo Whitaker', handle: '@leo.sundaytable', avatar: 'LW', tone: 'ocean', followers: 19800, influencer: true, countries: ['England', 'United States'], bio: 'Sunday roasts, breakfast stacks and puddings.' },
  { id: 'nina', name: 'Nina Volkova', handle: '@nina.panandplate', avatar: 'NV', tone: 'berry', followers: 730, countries: ['Russia', 'Germany'], bio: 'Dumplings and the occasional pancake marathon.' },
  { id: 'linh', name: 'Linh Nguyễn', handle: '@linh.herbkitchen', avatar: 'LN', tone: 'olive', followers: 920, countries: ['Vietnam', 'Thailand'], bio: 'Fresh herbs by the handful.' },
  { id: 'sami', name: 'Sami Haddad', handle: '@sami.setsthetable', avatar: 'SH', tone: 'ginger', followers: 680, countries: ['Lebanon', 'Morocco', 'Tunisia'], bio: 'Chickpeas, citrus, and extra bread for the sauce.' },
  { id: 'yuna', name: 'Yuna Park', handle: '@yuna.hotpan', avatar: 'YP', tone: 'ocean', followers: 1050, countries: ['South Korea', 'China'], bio: 'Rice, noodles and things that belong in a hot skillet.' },
  { id: 'rafi', name: 'Rafi Putra', handle: '@rafi.tastes', avatar: 'RP', tone: 'ginger', followers: 410, countries: ['Indonesia', 'Philippines'], bio: 'Savoury breakfasts and a little heat.' },
  { id: 'besa', name: 'Besa Leka', handle: '@besa.at.home', avatar: 'BL', tone: 'olive', followers: 184, private: true },
  { id: 'tomas', name: 'Tomás Velasco', handle: '@tomas.oliveoil', avatar: 'TV', tone: 'berry', followers: 267, private: true },
  { id: 'hana', name: 'Hana Amini', handle: '@hana.tinykitchen', avatar: 'HA', tone: 'ocean', followers: 98, private: true },
  { id: 'dion', name: 'Dion Krasniqi', handle: '@dion.supperclub', avatar: 'DK', tone: 'ginger', followers: 325, private: true }
];

const sponsoredRestaurants = [
  {
    id: 'dd-pizza', name: 'Piceri D&D', initials: 'D&D', detail: 'Pizzeria', style: 'pizza',
    url: 'https://maps.app.goo.gl/4SoktpnLdcbQTtgM6', image: './assets/dd-pizza.webp', alt: 'D&D Pizza logo'
  },
  {
    id: 'mrizi', name: 'Mrizi i Zanave', initials: 'MZ', detail: 'Agroturizëm', style: 'mrizi',
    url: 'https://www.mrizizanave.al/', image: './assets/mrizi.webp', alt: 'Stone farmhouse at Mrizi i Zanave'
  },
  {
    id: 'enna', name: 'Enna Restaurant Pizzeria', initials: 'E', detail: 'Restaurant and pizzeria', style: 'enna',
    url: 'https://maps.app.goo.gl/evqK6K5t1YA6K69w5', image: './assets/enna.webp', alt: 'Pizza Enna Restaurant and Camping logo'
  }
];

const chefCookbook = {
  title: 'The Cookbook of Chef Renis',
  price: '$10',
  cover: './assets/chef-renis.webp',
  authorId: 'renis',
  recipes: [
    {
      id: 'renis-honey-byrek', name: 'Feta and Honey Byrek', handle: '@chef.renis',
      country: 'Albania', category: 'Baking', time: '45 min',
      description: 'Crisp filo spirals filled with feta, finished with warm honey and sesame.',
      ingredients: ['8 sheets filo pastry', '250 g feta', '100 g ricotta', '1 egg', '60 g melted butter', '2 tbsp honey', '1 tbsp sesame seeds', 'Black pepper'],
      steps: [
        'Heat the oven to 190°C. Mash the feta with the ricotta, egg and several grinds of black pepper.',
        'Brush one sheet of filo with butter, lay a second sheet over it and butter that too. Spoon a quarter of the filling in a line along one long edge, roll into a log and coil it into a spiral. Repeat to make four spirals.',
        'Set the spirals on a lined tray, brush with the remaining butter and scatter with sesame. Bake for 25–30 minutes until golden and crisp. Drizzle with warm honey just before serving.'
      ]
    },
    {
      id: 'renis-lemon-chicken', name: 'Roast Lemon Chicken with Potatoes', handle: '@chef.renis',
      country: 'Albania', category: 'Comfort', time: '1 hr',
      description: 'Chicken thighs and potatoes roasted together with oregano, garlic and lemon.',
      ingredients: ['4 bone-in, skin-on chicken thighs', '700 g waxy potatoes', '1 lemon', '5 garlic cloves', '3 tbsp olive oil', '1 tsp dried oregano', '125 ml chicken stock', 'Salt, black pepper and chopped parsley'],
      steps: [
        'Heat the oven to 210°C. Cut the potatoes into wedges and toss with half the oil, salt and pepper. Spread them in a roasting tin and roast for 15 minutes.',
        'Rub the chicken with the remaining oil, lemon zest, oregano, salt and pepper. Nestle it skin-side up among the potatoes with the crushed garlic and lemon wedges. Pour the stock into the tin around the chicken.',
        'Roast for 30–35 minutes, until the potatoes are tender and the chicken reaches 74°C near the bone. Rest for five minutes and finish with parsley and the roasted lemon juice.'
      ]
    }
  ]
};

const sampleRecipeComments = {
  flija: [
    ['mira', 'My favourite part is the crisp top layer. We always bring the tray straight to the table.'],
    ['luan', 'This reminds me of weekends with my cousins. A spoonful of plain yogurt on the side is perfect.']
  ],
  'tave-kosi': [
    ['era', 'I let it rest a little before cutting so the yogurt topping holds together.'],
    ['giulia', 'The golden yogurt crust looks lovely. I’m saving this for Sunday lunch.']
  ],
  japrak: [
    ['sami', 'Mint and dill together are so good here. I serve mine with lemon wedges.']
  ],
  'it-carbonara': [
    ['giulia', 'I save a cup of pasta water before draining. A small splash helps the sauce coat every strand.'],
    ['leo', 'The trick that helped me was mixing the eggs in with the pan off the heat.']
  ],
  'mx-chilaquiles': [
    ['daniela', 'I add the chips right before serving so they still have a little crunch.']
  ],
  'christmas-gingerbread': [
    ['nina', 'These would make lovely gifts. I’d leave a few stars plain to dip in hot chocolate.'],
    ['ines', 'A little orange zest in the dough would be nice with the ginger.']
  ],
  'christmas-salmon': [
    ['mira', 'I’d serve this with roasted potatoes and a salad with plenty of herbs.']
  ],
  'christmas-panettone-pudding': [
    ['leo', 'This is exactly what I want to do with the panettone left over after Christmas.']
  ],
  'christmas-hot-chocolate': [
    ['haru', 'Dark chocolate and cinnamon sound so good together. I’d make this after a long winter walk.']
  ],
  'christmas-turkey-pilaf': [
    ['luan', 'The pilaf is my favourite part of a Christmas dinner like this.'],
    ['mira', 'I’d add a bowl of pickled vegetables to the table for something bright alongside the roast.']
  ],
  'christmas-yule-log': [
    ['leo', 'The fork marks make such a good bark pattern. A little icing sugar would look like snow.'],
    ['daniela', 'Rolling the sponge while it’s still warm is a great tip. Mine always cracks when I wait.']
  ],
  'christmas-mince-pies': [
    ['giulia', 'The pastry stars are such a nice touch. I’d serve these warm with coffee.']
  ],
  'christmas-melomakarona': [
    ['sami', 'Orange, honey and walnuts always remind me of the holidays.']
  ],
  'gb-sticky-toffee-pudding': [
    ['nina', 'Warm toffee sauce and a scoop of vanilla ice cream for me.']
  ]
};
