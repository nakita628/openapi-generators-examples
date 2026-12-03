import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetChannelRouter = t.router({
  postBatchGetChannel: t.procedure
    .input(
      z.object({
        arns: z
          .array(ChannelArnSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Array of ARNs, one per channel.' }),
      }),
    )
    .output(BatchGetChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
