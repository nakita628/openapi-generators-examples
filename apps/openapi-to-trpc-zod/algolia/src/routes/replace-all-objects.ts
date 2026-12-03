import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReplaceAllObjectsResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsRouter = t.router({
  getReplaceAllObjects: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objects: z.array(z.object({})),
        batchSize: z.int().default(1000).exactOptional(),
        scopes: z.array(ScopeTypeSchema).exactOptional(),
      }),
    )
    .output(ReplaceAllObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
