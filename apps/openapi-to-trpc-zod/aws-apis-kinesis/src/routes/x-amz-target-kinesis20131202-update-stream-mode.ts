import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStreamModeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202UpdateStreamModeRouter = t.router({
  postXAmzTargetKinesis20131202UpdateStreamMode: t.procedure
    .input(UpdateStreamModeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
