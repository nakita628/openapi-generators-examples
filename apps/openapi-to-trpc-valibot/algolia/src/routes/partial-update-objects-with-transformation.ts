import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WatchResponseSchema } from '../components'

const t = initTRPC.create()

export const partialUpdateObjectsWithTransformationRouter = t.router({
  postPartialUpdateObjectsWithTransformation: t.procedure
    .input(
      v.object({
        indexName: v.string(),
        objects: v.array(v.object({})),
        createIfNotExists: v.optional(v.boolean(), false),
        waitForTasks: v.optional(v.boolean(), false),
        batchSize: v.optional(v.pipe(v.number(), v.integer()), 1000),
        requestOptions: v.optional(v.object({})),
      }),
    )
    .output(v.array(WatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
