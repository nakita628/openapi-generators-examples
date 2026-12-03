import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetChannelRouter = t.router({
  postBatchGetChannel: t.procedure
    .input(
      v.object({
        arns: v.pipe(
          v.pipe(v.array(ChannelArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('Array of ARNs, one per channel.'),
        ),
      }),
    )
    .output(BatchGetChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
