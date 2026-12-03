import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReplaceAllObjectsWithTransformationResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsWithTransformationRouter = t.router({
  getReplaceAllObjectsWithTransformation: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objects: z.array(z.object({})),
        batchSize: z.int().default(1000).exactOptional(),
        scopes: z.array(ScopeTypeSchema).exactOptional(),
      }),
    )
    .output(ReplaceAllObjectsWithTransformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
