import { z } from 'zod';
import { ValidationError } from '../errors/domain-error';
export const idSchema = z.string().min(3).max(128).regex(/^[A-Za-z0-9_-]+$/);
export const idempotencyKeySchema = z.string().min(16).max(128);
export const parseOrThrow = <T>(schema: z.ZodType<T>, input: unknown): T => {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new ValidationError('Invalid request payload', parsed.error.flatten());
  return parsed.data;
};
