import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WatchResponseSchema } from '../components'

const t = initTRPC.create()

export const saveObjectsWithTransformationRouter = t.router({
  getSaveObjectsWithTransformation: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objects: z.array(z.object({})),
        waitForTasks: z.boolean().default(false).exactOptional(),
        batchSize: z.int().default(1000).exactOptional(),
        requestOptions: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(WatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
