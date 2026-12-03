import { initTRPC, TRPCError } from '@trpc/server'
import { StopServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStopServerRouter = t.router({
  postXAmzTargetTransferServiceStopServer: t.procedure
    .input(StopServerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
