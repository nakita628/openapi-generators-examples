import { initTRPC, TRPCError } from '@trpc/server'
import { ExecuteBudgetActionRequestSchema, ExecuteBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction: t.procedure
    .input(ExecuteBudgetActionRequestSchema)
    .output(ExecuteBudgetActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
