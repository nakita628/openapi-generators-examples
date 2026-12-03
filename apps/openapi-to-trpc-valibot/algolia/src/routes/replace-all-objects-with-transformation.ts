import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReplaceAllObjectsWithTransformationResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsWithTransformationRouter = t.router({
  getReplaceAllObjectsWithTransformation: t.procedure
    .input(
      v.object({
        indexName: v.string(),
        objects: v.array(v.object({})),
        batchSize: v.optional(v.pipe(v.number(), v.integer()), 1000),
        scopes: v.optional(v.array(ScopeTypeSchema)),
      }),
    )
    .output(ReplaceAllObjectsWithTransformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
