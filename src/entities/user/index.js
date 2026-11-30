import { createStore } from 'zustand/vanilla';
import { persist, createJSONStorage } from 'zustand/middleware';
import { z } from 'zod';
import { STORAGE_KEYS } from '../../shared/config/routes.js';

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  passwordHash: z.string(),
  tastes: z.array(z.string()),
  createdAt: z.number(),
});

export const normalizeEmail = (email) => email.trim().toLowerCase();

export const usersStore = createStore(
  persist(
    (set) => ({
      users: {},
      add: (user) => set((state) => ({ users: { ...state.users, [user.email]: userSchema.parse(user) } })),
      setTastes: (email, tastes) =>
        set((state) => ({ users: { ...state.users, [email]: { ...state.users[email], tastes } } })),
    }),
    {
      name: STORAGE_KEYS.users,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ users: state.users }),
    },
  ),
);

export const findUserByEmail = (email) => usersStore.getState().users[normalizeEmail(email)] ?? null;

export const findUserById = (id) => Object.values(usersStore.getState().users).find((user) => user.id === id) ?? null;
