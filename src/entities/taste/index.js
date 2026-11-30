import { z } from 'zod';

export const MAX_TASTES = 3;
export const TRACKS_PER_TASTE = 3;

export const TASTES = [
  { id: 'lofi', title: 'Lo-fi', mood: 'Долгий код без отвлечений', icon: 'coffee' },
  { id: 'synthwave', title: 'Синтвейв', mood: 'Ночной деплой', icon: 'sunset' },
  { id: 'ambient', title: 'Эмбиент', mood: 'Глубокий фокус', icon: 'wave' },
  { id: 'jazz', title: 'Джаз', mood: 'Ревью без стресса', icon: 'note' },
  { id: 'electronic', title: 'Электроника', mood: 'Спринт перед дедлайном', icon: 'bolt' },
];

export const findTaste = (id) => TASTES.find((taste) => taste.id === id);

export const tastesSchema = z
  .array(z.enum(TASTES.map((taste) => taste.id)))
  .min(1, 'Выберите хотя бы один вкус')
  .max(MAX_TASTES, `Не больше ${MAX_TASTES} вкусов`);
