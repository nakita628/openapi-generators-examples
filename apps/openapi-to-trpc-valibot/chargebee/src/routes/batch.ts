import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchUsageEvents: t.procedure
    .output(
      v.pipe(
        v.object({
          batch_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('The unique identifier for the batch of usage events processed.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          failed_events: v.pipe(
            v.array(v.pipe(v.any(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
