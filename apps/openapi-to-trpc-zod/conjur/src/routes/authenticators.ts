import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticators: t.procedure
    .output(
      z.object({
        installed: z
          .array(z.string())
          .meta({
            description: 'The authenticators installed on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
        configured: z
          .array(z.string())
          .meta({
            description: 'The authenticators configured on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
        enabled: z
          .array(z.string())
          .meta({
            description: 'The authenticators enabled on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
