import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteObjectsRouter = t.router({
  postDeleteObjects: t.procedure
    .input(
      v.object({
        indexName: v.string(),
        objectIDs: v.array(v.string()),
        waitForTasks: v.optional(v.boolean()),
        batchSize: v.optional(v.pipe(v.number(), v.integer())),
        requestOptions: v.optional(v.object({})),
      }),
    )
    .output(v.array(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
