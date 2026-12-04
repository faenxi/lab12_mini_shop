import { z } from 'zod';

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Ім’я має містити щонайменше 2 символи'),
  email: z.string().trim().email('Введіть коректний email'),
  address: z.string().trim().min(5, 'Адреса має містити щонайменше 5 символів'),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
