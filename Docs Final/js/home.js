function renderHome(){const root=$('featured-events');root.replaceChildren(...sortedEvents().filter(e=>e.featured&&!past(e)).slice(0,3).map(e=>eventCard(e)));if(!root.children.length)empty(root,'No upcoming demonstration events.');}
renderHome();document.addEventListener('demochange',renderHome);
