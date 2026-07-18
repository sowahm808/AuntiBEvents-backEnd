import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PaystackAdapter } from '../../src/adapters/payments/paystack/paystack-adapter';
describe('Paystack webhook security', () => { it('validates signatures over the raw body', async () => { const raw=Buffer.from(JSON.stringify({event:'charge.success',data:{id:1,reference:'tx_1',status:'success'}})); const secret='webhook-secret'; const sig=createHmac('sha512', secret).update(raw).digest('hex'); const adapter=new PaystackAdapter('sk_test', secret); await expect(adapter.verifyWebhookSignature(raw, {'x-paystack-signature':sig})).resolves.toBe(true); }); });
