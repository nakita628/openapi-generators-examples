import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const samlRouter = t.router({
  getSamlMetadata: t.procedure
    .input(z.object({ download: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSamlAcs: t.procedure
    .input(
      z.object({
        RelayState: z
          .xor([
            z
              .url()
              .meta({
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
            z
              .uuid()
              .meta({
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
          ])
          .exactOptional(),
        SAMLArt: z.string().exactOptional(),
        SAMLResponse: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
