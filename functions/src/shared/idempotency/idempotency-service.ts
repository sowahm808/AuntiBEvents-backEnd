import { createHash } from 'node:crypto';
import { Timestamp } from 'firebase-admin/firestore';
import { ConflictError } from '../errors/domain-error';
import { collections, db } from '../firestore/collections';
export type IdempotencyStatus = 'processing' | 'succeeded' | 'failed';
export const requestHash = (payload: unknown): string => createHash('sha256').update(JSON.stringify(payload)).digest('hex');
export const reserveIdempotencyKey = async (key:string, operation:string, actorId:string, payload:unknown): Promise<void> => { const ref=db().collection(collections.idempotency).doc(`${operation}_${actorId}_${key}`); const hash=requestHash(payload); await db().runTransaction(async tx=>{ const snap=await tx.get(ref); if(snap.exists){ const existing=snap.data() as {requestHash:string}; if(existing.requestHash!==hash) throw new ConflictError('Idempotency key reused with different payload'); return; } tx.create(ref,{key,operation,actorId,requestHash:hash,status:'processing' satisfies IdempotencyStatus,createdAt:Timestamp.now(),expiresAt:Timestamp.fromMillis(Date.now()+24*60*60*1000)}); }); };
