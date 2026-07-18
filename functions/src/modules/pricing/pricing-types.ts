import { z } from 'zod';
import { moneySchema } from '../../shared/money/money';
export const priceComponentSchema = z.object({ baseAmount: moneySchema, cleaningFee: moneySchema, serviceFee: moneySchema, taxAmount: moneySchema, discountAmount: moneySchema, platformCommission: moneySchema, pspFee: moneySchema, hostNetAmount: moneySchema, organizerNetAmount: moneySchema, totalAmount: moneySchema, commissionRuleSnapshot: z.object({ basisPoints: z.number().int(), fixedMinor: z.number().int(), version: z.string() }) });
export type PriceComponents = z.infer<typeof priceComponentSchema>;
