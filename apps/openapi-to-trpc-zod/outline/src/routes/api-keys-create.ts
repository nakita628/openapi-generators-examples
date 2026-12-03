import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeySchema } from '../components'

const t = initTRPC.create()

export const apiKeysCreateRouter = t.router({
  postApiKeysCreate: t.procedure
    .input(
      z.object({
        name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'An optional date and time when the key should expire.' })
          .exactOptional(),
        scope: z
          .array(z.string())
          .meta({
            description:
              'An optional list of scopes to restrict which endpoints the key can access.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ApiKeySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
