import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBudgetActionRequestSchema, CreateBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction: t.procedure
    .input(CreateBudgetActionRequestSchema)
    .output(CreateBudgetActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
