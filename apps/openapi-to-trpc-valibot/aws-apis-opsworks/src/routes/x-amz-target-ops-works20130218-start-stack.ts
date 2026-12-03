import { initTRPC, TRPCError } from '@trpc/server'
import { StartStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StartStackRouter = t.router({
  postXAmzTargetOpsWorks20130218StartStack: t.procedure
    .input(StartStackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
