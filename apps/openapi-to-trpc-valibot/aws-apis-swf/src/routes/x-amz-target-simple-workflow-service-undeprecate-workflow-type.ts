import { initTRPC, TRPCError } from '@trpc/server'
import { UndeprecateWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowType: t.procedure
    .input(UndeprecateWorkflowTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
