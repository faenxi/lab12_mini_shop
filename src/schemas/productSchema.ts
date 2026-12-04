import { z } from 'zod';

export const productSchema = z.object({
  title: z.string().trim().min(3, 'Назва має містити щонайменше 3 символи'),
  description: z.string().trim().min(10, 'Опис має містити щонайменше 10 символів'),
  category: z.string().min(1, 'Оберіть категорію'),
  price: z
    .number({ invalid_type_error: 'Вкажіть ціну числом' })
    .positive('Ціна має бути більшою за 0'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
