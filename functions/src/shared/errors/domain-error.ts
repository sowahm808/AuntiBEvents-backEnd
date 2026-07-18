export type ErrorCode =
  | 'authentication' | 'authorization' | 'validation' | 'not-found' | 'conflict'
  | 'inventory-unavailable' | 'hold-expired' | 'quote-expired'
  | 'payment-initialization' | 'payment-verification' | 'refund' | 'payout'
  | 'verification' | 'rate-limit';

export class DomainError extends Error {
  constructor(public readonly code: ErrorCode, message: string, public readonly details?: unknown) { super(message); }
}
export class AuthenticationError extends DomainError { constructor(message='Authentication required'){super('authentication',message);} }
export class AuthorizationError extends DomainError { constructor(message='Not authorized'){super('authorization',message);} }
export class ValidationError extends DomainError { constructor(message='Validation failed', details?: unknown){super('validation',message,details);} }
export class ResourceNotFoundError extends DomainError { constructor(message='Resource not found'){super('not-found',message);} }
export class ConflictError extends DomainError { constructor(message='Conflict'){super('conflict',message);} }
export class InventoryUnavailableError extends DomainError { constructor(message='Inventory unavailable'){super('inventory-unavailable',message);} }
export class HoldExpiredError extends DomainError { constructor(message='Inventory hold expired'){super('hold-expired',message);} }
export class QuoteExpiredError extends DomainError { constructor(message='Quote expired'){super('quote-expired',message);} }
export class PaymentInitializationError extends DomainError { constructor(message='Payment initialization failed'){super('payment-initialization',message);} }
export class PaymentVerificationError extends DomainError { constructor(message='Payment verification failed'){super('payment-verification',message);} }
export class RefundError extends DomainError { constructor(message='Refund failed'){super('refund',message);} }
export class PayoutError extends DomainError { constructor(message='Payout failed'){super('payout',message);} }
export class VerificationError extends DomainError { constructor(message='Verification failed'){super('verification',message);} }
export class RateLimitError extends DomainError { constructor(message='Rate limited'){super('rate-limit',message);} }
