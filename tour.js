const startFoodGlobeTour = (() => {
  const tourSteps = [
    {
      view: 'home', title: 'Hi, I’m Flia!',
      copy: 'We’re here to bring people together through food. Let me show you around.'
    },
    {
      view: 'home', title: 'Home',
      copy: 'Scroll through recommended recipes from the community. Tap a recipe to see the ingredients and how to make it, or save it for later.'
    },
    {
      view: 'explore', title: 'Explore',
      copy: 'Search for a dish or ingredient, filter by country or category, or enter what’s in your pantry to find recipes you can make.'
    },
    {
      view: 'cookbooks', title: 'Cookbooks',
      copy: 'Create your own cookbooks to collect recipes you love, or explore partner cookbooks and try their sample recipes.'
    },
    {
      view: 'restaurants', title: 'Restaurants',
      copy: 'Discover restaurants, save them to Want to go, and rate your visits from 1 to 5 stars.',
      example: 'Taking a trip to Rome? Make a Rome Trip list for the restaurants you want to visit and a cookbook for dishes you want to try, like carbonara.'
    },
    {
      view: 'profile', title: 'Profile',
      copy: 'This is where people can get to know you through food. Your profile shows your username, favourite dishes, and the recipes you share.'
    },
    {
      view: 'home', title: 'Let’s eat!',
      copy: 'Enjoy your next food experience with FoodGlobe. Find something delicious and share it with someone.'
    }
  ];

  const tour = document.querySelector('#foodglobe-tour');
  const position = document.querySelector('#tour-position');
  const mascot = document.querySelector('#tour-mascot');
  const title = document.querySelector('#tour-title');
  const copy = document.querySelector('#tour-copy');
  const example = document.querySelector('#tour-example');
  const skip = document.querySelector('#tour-skip');
  const back = document.querySelector('#tour-back');
  const next = document.querySelector('#tour-next');
  const seenKey = 'tour-seen';
  const poses = ['./assets/tour-mascot-standing.webp', './assets/tour-mascot-pointing.webp'];
  let step = 0;
  let returnView;

  function showStep() {
    const current = tourSteps[step];
    if (state.view !== current.view) navigate(current.view);
    position.textContent = (step + 1) + ' of ' + tourSteps.length;
    mascot.src = poses[step % poses.length];
    title.textContent = current.title;
    copy.textContent = current.copy;
    example.textContent = current.example ?? '';
    example.hidden = !current.example;
    back.disabled = step === 0;
    next.textContent = step === tourSteps.length - 1 ? 'Start exploring' : 'Next';
    tour.scrollTop = 0;
  }

  function start() {
    if (tour.open || dialog.open) return;
    returnView = state.view;
    step = 0;
    showStep();
    tour.showModal();
    document.body.classList.add('tour-open');
    title.focus({ preventScroll: true });
  }

  skip.addEventListener('click', () => tour.close());
  back.addEventListener('click', () => {
    if (step === 0) return;
    step--;
    showStep();
    title.focus({ preventScroll: true });
  });
  next.addEventListener('click', () => {
    if (step === tourSteps.length - 1) {
      tour.close();
      return;
    }
    step++;
    showStep();
    title.focus({ preventScroll: true });
  });
  tour.addEventListener('close', () => {
    document.body.classList.remove('tour-open');
    try {
      save(seenKey, true);
    } catch {
      // Closing still works when the browser blocks local storage.
    }
    if (state.view !== returnView) navigate(returnView);
    const replay = app.querySelector('[data-action="start-tour"]');
    (replay ?? app).focus({ preventScroll: true });
  });

  document.addEventListener('DOMContentLoaded', () => {
    if (read('fg-' + seenKey, false)) return;
    if (document.documentElement.classList.contains('first-launch')) {
      document.addEventListener('foodglobe-welcome-dismissed', start, { once: true });
    } else {
      start();
    }
  }, { once: true });

  return start;
})();
