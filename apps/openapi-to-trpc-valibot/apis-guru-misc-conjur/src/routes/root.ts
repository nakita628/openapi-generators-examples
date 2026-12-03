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
        service_id: v.string(),
        account: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(v.object({ authenticator: v.string(), service_id: v.string(), account: v.string() }))
    .output(
      v.object({
        error: v.optional(
          v.pipe(
            v.string(),
            v.description('The error message if there was an error'),
            v.metadata({
              examples: [
                "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
              ],
            }),
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description("The status of the endpoint, 'error' if there was an error"),
          v.metadata({ examples: ['error'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
