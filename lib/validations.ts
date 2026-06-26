import { z } from 'zod';

export const notifySchema = z.object({
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
});

export type NotifyInput = z.infer<typeof notifySchema>;
