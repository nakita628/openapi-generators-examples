import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202CreateStreamRouter = t.router({
  postXAmzTargetKinesis20131202CreateStream: t.procedure
    .input(CreateStreamInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
