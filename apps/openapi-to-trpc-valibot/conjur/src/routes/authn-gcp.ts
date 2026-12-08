import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authnGcpRouter = t.router({
  postAuthnGcpAccountAuthenticate: t.procedure
    .input(v.object({ account: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnGcpAccountStatus: t.procedure
    .input(v.object({ account: v.string() }))
    .output(
      v.object({
        status: v.pipe(
          v.string(),
          v.description("The status of the endpoint, 'error' if there was an error"),
          v.metadata({ examples: ['error'] }),
        ),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
