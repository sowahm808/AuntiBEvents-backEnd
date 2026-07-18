import { getAuth } from 'firebase-admin/auth';
import { Timestamp } from 'firebase-admin/firestore';
import { auth } from 'firebase-functions/v1';
import { collections, db } from '../../shared/firestore/collections';
import { defaultClaims } from '../../shared/auth/claims';
import { writeAuditLog } from '../audit/audit-service';
export const onUserCreate = auth.user().onCreate(async user => { await getAuth().setCustomUserClaims(user.uid, defaultClaims()); await db().collection(collections.users).doc(user.uid).set({ displayName:user.displayName ?? null, email:user.email ?? null, phone:user.phoneNumber ?? null, country:'GH', verificationStatus:'not-started', accountStatus:'active', notificationPreferences:{push:true,email:true,sms:false}, createdAt:Timestamp.now(), updatedAt:Timestamp.now() }, {merge:true}); await writeAuditLog({action:'user.created',actorId:'system',targetType:'user',targetId:user.uid,reason:'auth-trigger'}); });
export const onUserDelete = auth.user().onDelete(async user => { await db().collection(collections.users).doc(user.uid).set({ displayName:null, email:null, phone:null, accountStatus:'deleted', anonymizedAt:Timestamp.now(), updatedAt:Timestamp.now() }, {merge:true}); await writeAuditLog({action:'user.deleted',actorId:'system',targetType:'user',targetId:user.uid,reason:'retention-policy-anonymization'}); });
