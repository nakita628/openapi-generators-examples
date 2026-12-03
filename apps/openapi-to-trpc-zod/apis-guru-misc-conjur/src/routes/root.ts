import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  patchAuthenticatorAccount: t.procedure
    .input(
      z.object({
        authenticator: z.enum([
          'authn-iam',
          'authn-oidc',
          'authn-ldap',
          'authn-k8s',
          'authn-gcp',
          'authn-azure',
          'authn-jwt',
        ]),
        account: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorServiceIdAccount: t.procedure
    .input(
      z.object({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: z.string(),
        account: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(z.object({ authenticator: z.string(), service_id: z.string(), account: z.string() }))
    .output(
      z.object({
        error: z
          .string()
          .meta({
            description: 'The error message if there was an error',
            examples: [
              "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
            ],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: "The status of the endpoint, 'error' if there was an error",
            examples: ['error'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
