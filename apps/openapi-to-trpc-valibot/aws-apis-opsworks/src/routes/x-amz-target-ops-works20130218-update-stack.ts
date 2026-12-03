import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateStackRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateStack: t.procedure
    .input(UpdateStackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
