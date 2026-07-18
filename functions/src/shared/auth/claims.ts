import type { DecodedIdToken } from 'firebase-admin/auth';
import { AuthorizationError } from '../errors/domain-error';
export type Role = 'guest'|'host'|'organizer'|'staff'|'admin';
export const permissions = ['listings.read','listings.write','bookings.manage','checkin.manage','payouts.view','payouts.approve','refunds.manage','users.manage','kyc.review','disputes.manage','reports.view','settings.manage'] as const;
export type Permission = (typeof permissions)[number];
export interface MarketplaceClaims { roles: Role[]; permissions: Permission[]; }
export const defaultClaims = (): MarketplaceClaims => ({ roles: ['guest'], permissions: [] });
export const requirePermission = (token: DecodedIdToken, permission: Permission): void => {
  const perms = (token.permissions as string[] | undefined) ?? [];
  const roles = (token.roles as string[] | undefined) ?? [];
  if (!perms.includes(permission) && !roles.includes('admin')) throw new AuthorizationError(`Missing permission ${permission}`);
};
