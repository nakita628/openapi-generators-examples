import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteObjectsRouter = t.router({
  postDeleteObjects: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        objectIDs: z.array(z.string()),
        waitForTasks: z.boolean().exactOptional(),
        batchSize: z.int().exactOptional(),
        requestOptions: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
