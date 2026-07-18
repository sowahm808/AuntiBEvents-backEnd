import { initializeApp } from 'firebase-admin/app';
initializeApp();
export { onUserCreate, onUserDelete } from './modules/users/user-triggers';
export { assignRoles, assignPermissions } from './modules/admin/admin-functions';
export { paystackWebhook } from './webhooks/paystack-webhook';
