import { initTRPC, TRPCError } from '@trpc/server'
import { DeprecateDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateDomain: t.procedure
    .input(DeprecateDomainInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
