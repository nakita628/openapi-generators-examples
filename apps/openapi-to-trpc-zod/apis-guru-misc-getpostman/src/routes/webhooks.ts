import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspace_id}}'] })
          .exactOptional(),
        webhook: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['{{collection_id}}'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['{{webhook_name}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
