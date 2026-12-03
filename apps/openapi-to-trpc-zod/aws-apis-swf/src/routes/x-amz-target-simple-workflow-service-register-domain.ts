import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterDomain: t.procedure
    .input(RegisterDomainInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
