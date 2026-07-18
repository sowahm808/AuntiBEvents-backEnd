import { afterAll, beforeAll, describe, it } from 'vitest';
import { assertFails, assertSucceeds, initializeTestEnvironment, RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { readFileSync } from 'node:fs';
let env: RulesTestEnvironment;
beforeAll(async () => { env = await initializeTestEnvironment({ projectId:'demo-auntibevents', firestore:{ rules: readFileSync('../firestore.rules','utf8') } }); });
afterAll(async () => { await env.cleanup(); });
describe('firestore rules', () => { it('prevents client writes to audit logs', async () => { const db=env.authenticatedContext('u1',{roles:['admin']}).firestore(); await assertFails(db.collection('auditLogs').add({action:'tamper'})); }); it('allows users to read own profile', async () => { await env.withSecurityRulesDisabled(async ctx => ctx.firestore().doc('users/u1').set({displayName:'Ama'})); const db=env.authenticatedContext('u1',{roles:['guest']}).firestore(); await assertSucceeds(db.doc('users/u1').get()); }); });
