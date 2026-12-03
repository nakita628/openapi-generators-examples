import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterActivityType: t.procedure
    .input(RegisterActivityTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
