import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const partialUpdateObjectsRouter = t.router({
  postPartialUpdateObjects: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objects: z.array(z.object({})),
        createIfNotExists: z.boolean().default(false).exactOptional(),
        waitForTasks: z.boolean().default(false).exactOptional(),
        batchSize: z.int().default(1000).exactOptional(),
        requestOptions: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
