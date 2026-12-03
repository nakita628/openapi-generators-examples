import { initTRPC, TRPCError } from '@trpc/server'
import { SuccessResponseSchema, TmpChannelSubscriberSetRequestSchema } from '../components'

const t = initTRPC.create()

export const tmpchannelRouter = t.router({
  postTmpchannelSubscriberSet: t.procedure
    .input(TmpChannelSubscriberSetRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
