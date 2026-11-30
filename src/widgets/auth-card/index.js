export const createAuthCard = ({ title, lead, form, footerText, footerLink }) => {
  const card = document.createElement('section');
  card.classList.add('card');

  const heading = document.createElement('h2');
  heading.classList.add('card__title');
  heading.textContent = title;

  const leadElement = document.createElement('p');
  leadElement.classList.add('card__lead');
  leadElement.textContent = lead;

  const footer = document.createElement('p');
  footer.classList.add('card__footer');
  footer.append(`${footerText} `, footerLink);

  card.append(heading, leadElement, form, footer);
  return card;
};
