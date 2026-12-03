import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetStreamKeyRouter = t.router({
  postBatchGetStreamKey: t.procedure
    .input(
      z.object({
        arns: z
          .array(StreamKeyArnSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Array of ARNs, one per stream key.' }),
      }),
    )
    .output(BatchGetStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
