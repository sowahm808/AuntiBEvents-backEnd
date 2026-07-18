import { Timestamp } from 'firebase-admin/firestore';
import { collections, db } from '../../shared/firestore/collections';
export interface AuditLog { action:string; actorId:string; actorRole?:string; targetType:string; targetId:string; beforeSummary?:Record<string,unknown>; afterSummary?:Record<string,unknown>; reason:string; requestId?:string; ipHash?:string; userAgentSummary?:string; createdAt:Timestamp; }
export const writeAuditLog = async (audit: Omit<AuditLog,'createdAt'>): Promise<void> => { await db().collection(collections.auditLogs).add({ ...audit, createdAt: Timestamp.now() }); };
