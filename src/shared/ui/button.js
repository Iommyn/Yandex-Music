export const createButton = ({ text, variant = 'primary', type = 'button', block = false }) => {
  const button = document.createElement('button');
  button.type = type;
  button.classList.add('button', `button--${variant}`);
  if (block) button.classList.add('button--block');
  button.textContent = text;
  return button;
};
