import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const chunkedBatchRouter = t.router({
  getChunkedBatch: t.procedure
    .input(
      v.object({
        indexName: v.string(),
        objects: v.array(v.object({})),
        action: v.optional(ActionSchema),
        waitForTasks: v.optional(v.boolean()),
        batchSize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(BatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
