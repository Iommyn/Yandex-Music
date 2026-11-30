import { z } from 'zod';
import { usersStore, findUserByEmail, findUserById, normalizeEmail } from '../../../entities/user/index.js';
import { sessionStore } from '../../../entities/session/index.js';
import { hashPassword, createId } from '../../../shared/lib/crypto.js';

const emailSchema = z.string().trim().min(1, 'Введите email').pipe(z.email('Проверьте email'));

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Имя от 2 символов').max(40, 'Имя до 40 символов'),
  email: emailSchema,
  password: z
    .string()
    .min(8, 'Не меньше 8 символов')
    .regex(/[A-Za-zА-Яа-яЁё]/, 'Добавьте хотя бы одну букву')
    .regex(/\d/, 'Добавьте хотя бы одну цифру'),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Введите пароль'),
});

const toFieldErrors = (error) =>
  error.issues.reduce((errors, issue) => {
    const field = issue.path[0];
    return errors[field] ? errors : { ...errors, [field]: issue.message };
  }, {});

export const register = async (values) => {
  const parsed = registerSchema.safeParse(values);
  if (!parsed.success) return { ok: false, errors: toFieldErrors(parsed.error) };

  const { name, password } = parsed.data;
  const email = normalizeEmail(parsed.data.email);
  if (findUserByEmail(email)) return { ok: false, errors: { email: 'Такой email уже зарегистрирован' } };

  const user = {
    id: createId(),
    name,
    email,
    passwordHash: await hashPassword(password, email),
    tastes: [],
    createdAt: Date.now(),
  };
  usersStore.getState().add(user);
  sessionStore.getState().signIn(user.id);
  return { ok: true, user };
};

export const login = async (values) => {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return { ok: false, errors: toFieldErrors(parsed.error) };

  const email = normalizeEmail(parsed.data.email);
  const user = findUserByEmail(email);
  if (!user || user.passwordHash !== (await hashPassword(parsed.data.password, email))) {
    return { ok: false, errors: { password: 'Неверный email или пароль' } };
  }

  sessionStore.getState().signIn(user.id);
  return { ok: true, user };
};

export const logout = () => sessionStore.getState().signOut();

export const getCurrentUser = () => {
  const { userId } = sessionStore.getState();
  return userId ? findUserById(userId) : null;
};
