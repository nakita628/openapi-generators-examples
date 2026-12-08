import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authnGcpRouter = t.router({
  postAuthnGcpAccountAuthenticate: t.procedure
    .input(z.object({ account: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnGcpAccountStatus: t.procedure
    .input(z.object({ account: z.string() }))
    .output(
      z.object({
        status: z
          .string()
          .meta({
            description: "The status of the endpoint, 'error' if there was an error",
            examples: ['error'],
          }),
        error: z
          .string()
          .meta({
            description: 'The error message if there was an error',
            examples: [
              "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
