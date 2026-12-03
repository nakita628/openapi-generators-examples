import { initTRPC, TRPCError } from '@trpc/server'
import { StopStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StopStackRouter = t.router({
  postXAmzTargetOpsWorks20130218StopStack: t.procedure
    .input(StopStackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
