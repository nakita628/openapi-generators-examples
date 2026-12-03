import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchUsageEvents: t.procedure
    .output(
      z
        .object({
          batch_id: z
            .string()
            .max(36)
            .meta({
              description: 'The unique identifier for the batch of usage events processed.\n',
              examples: [null],
              deprecated: false,
            }),
          failed_events: z
            .array(z.any().meta({ examples: [null] }))
            .meta({ examples: [null], deprecated: false }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
