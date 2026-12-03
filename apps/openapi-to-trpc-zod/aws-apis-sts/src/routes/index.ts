import { initTRPC } from '@trpc/server'
import { ActionAssumeRoleRouter } from './action-assume-role'
import { ActionAssumeRoleWithSAMLRouter } from './action-assume-role-with-saml'
import { ActionAssumeRoleWithWebIdentityRouter } from './action-assume-role-with-web-identity'
import { ActionDecodeAuthorizationMessageRouter } from './action-decode-authorization-message'
import { ActionGetAccessKeyInfoRouter } from './action-get-access-key-info'
import { ActionGetCallerIdentityRouter } from './action-get-caller-identity'
import { ActionGetFederationTokenRouter } from './action-get-federation-token'
import { ActionGetSessionTokenRouter } from './action-get-session-token'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAssumeRole: ActionAssumeRoleRouter,
  ActionAssumeRoleWithSAML: ActionAssumeRoleWithSAMLRouter,
  ActionAssumeRoleWithWebIdentity: ActionAssumeRoleWithWebIdentityRouter,
  ActionDecodeAuthorizationMessage: ActionDecodeAuthorizationMessageRouter,
  ActionGetAccessKeyInfo: ActionGetAccessKeyInfoRouter,
  ActionGetCallerIdentity: ActionGetCallerIdentityRouter,
  ActionGetFederationToken: ActionGetFederationTokenRouter,
  ActionGetSessionToken: ActionGetSessionTokenRouter,
})
