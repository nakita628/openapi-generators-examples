import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  patchAuthenticatorAccount: t.procedure
    .input(
      v.object({
        authenticator: v.picklist([
          'authn-iam',
          'authn-oidc',
          'authn-ldap',
          'authn-k8s',
          'authn-gcp',
          'authn-azure',
          'authn-jwt',
        ]),
        account: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorServiceIdAccount: t.procedure
    .input(
      v.object({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)),
        account: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(
      v.object({
        authenticator: v.string(),
        service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)),
        account: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
