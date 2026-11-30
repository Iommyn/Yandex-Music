export const createField = ({ label, name, type = 'text', placeholder = '', hint = '', autocomplete = 'off' }) => {
  const id = `field-${name}`;

  const root = document.createElement('div');
  root.classList.add('field');

  const labelElement = document.createElement('label');
  labelElement.classList.add('field__label');
  labelElement.htmlFor = id;
  labelElement.textContent = label;

  const input = document.createElement('input');
  input.classList.add('field__input');
  input.id = id;
  input.name = name;
  input.type = type;
  input.placeholder = placeholder;
  input.autocomplete = autocomplete;

  const message = document.createElement('p');
  message.classList.add('field__message');
  message.id = `${id}-message`;
  message.textContent = hint;
  input.setAttribute('aria-describedby', message.id);

  root.append(labelElement, input, message);

  const setError = (error) => {
    root.classList.toggle('field--error', Boolean(error));
    input.setAttribute('aria-invalid', String(Boolean(error)));
    message.textContent = error || hint;
  };

  return { root, input, setError };
};
