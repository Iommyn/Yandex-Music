export const createAuthCard = ({ title, lead, form, actions = [], footerText, footerLink }) => {
  const card = document.createElement('section');
  card.classList.add('card');

  const heading = document.createElement('h2');
  heading.classList.add('card__title');
  heading.textContent = title;

  const leadElement = document.createElement('p');
  leadElement.classList.add('card__lead');
  leadElement.textContent = lead;

  card.append(heading, leadElement, form);

  if (actions.length) {
    const actionsElement = document.createElement('div');
    actionsElement.classList.add('card__actions');
    actionsElement.append(...actions);
    card.append(actionsElement);
  }

  const footer = document.createElement('p');
  footer.classList.add('card__footer');
  footer.append(`${footerText} `, footerLink);

  card.append(footer);
  return card;
};
