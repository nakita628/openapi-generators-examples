import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterWorkflowType: t.procedure
    .input(RegisterWorkflowTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
