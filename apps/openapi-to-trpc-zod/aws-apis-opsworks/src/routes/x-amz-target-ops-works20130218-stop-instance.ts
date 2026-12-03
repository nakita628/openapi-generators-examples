import { initTRPC, TRPCError } from '@trpc/server'
import { StopInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StopInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218StopInstance: t.procedure
    .input(StopInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
