import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const chunkedBatchRouter = t.router({
  getChunkedBatch: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objects: z.array(z.object({})),
        action: ActionSchema.exactOptional(),
        waitForTasks: z.boolean().exactOptional(),
        batchSize: z.int().exactOptional(),
      }),
    )
    .output(z.array(BatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
