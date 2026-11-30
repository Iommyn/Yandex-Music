import { createButton, createField } from '../../../shared/ui/index.js';
import { login, register } from '../model/index.js';

const createAuthForm = ({ fields, submitText, action, onSuccess }) => {
  const form = document.createElement('form');
  form.classList.add('auth-form');
  form.noValidate = true;

  const controls = fields.map(createField);
  const submit = createButton({ text: submitText, type: 'submit', block: true });
  controls.forEach((control) => form.append(control.root));
  form.append(submit);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    const result = await action(Object.fromEntries(new FormData(form)));
    submit.disabled = false;

    controls.forEach((control) => control.setError(result.errors?.[control.input.name]));
    if (result.ok) {
      onSuccess(result.user);
      return;
    }
    controls.find((control) => result.errors?.[control.input.name])?.input.focus();
  });

  return form;
};

export const createLoginForm = ({ onSuccess }) =>
  createAuthForm({
    fields: [
      { label: 'Email', name: 'email', type: 'email', placeholder: 'you@hexlet.io', autocomplete: 'email' },
      { label: 'Пароль', name: 'password', type: 'password', placeholder: 'Не меньше 8 символов', autocomplete: 'current-password' },
    ],
    submitText: 'Войти',
    action: login,
    onSuccess,
  });

export const createRegisterForm = ({ onSuccess }) =>
  createAuthForm({
    fields: [
      { label: 'Имя', name: 'name', placeholder: 'Евгений', autocomplete: 'given-name' },
      { label: 'Email', name: 'email', type: 'email', placeholder: 'you@hexlet.io', autocomplete: 'email' },
      {
        label: 'Пароль',
        name: 'password',
        type: 'password',
        hint: 'Не меньше 8 символов, буквы и цифры',
        autocomplete: 'new-password',
      },
    ],
    submitText: 'Создать аккаунт',
    action: register,
    onSuccess,
  });
