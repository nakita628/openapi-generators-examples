import { initTRPC, TRPCError } from '@trpc/server'
import { DeprecateActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateActivityType: t.procedure
    .input(DeprecateActivityTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
