import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllBatchesSchema, BatchViewSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(20).exactOptional(),
        from: z.int().min(0).exactOptional(),
        reverse: z.boolean().exactOptional(),
        batchUids: z.int().min(0).exactOptional(),
        uids: z.array(z.int().min(0)).exactOptional(),
        canceledBy: z.array(z.int().min(0)).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        statuses: z.array(StatusSchema).exactOptional(),
        indexUids: z.array(z.string()).exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(AllBatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesBatchUid: t.procedure
    .input(z.object({ batchUid: z.string() }))
    .output(BatchViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
