import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllBatchesSchema, BatchViewSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        from: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        reverse: v.optional(v.boolean()),
        batchUids: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        uids: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        canceledBy: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        types: v.optional(v.array(v.string())),
        statuses: v.optional(v.array(StatusSchema)),
        indexUids: v.optional(v.array(v.string())),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
      }),
    )
    .output(AllBatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesBatchUid: t.procedure
    .input(v.object({ batchUid: v.string() }))
    .output(BatchViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
