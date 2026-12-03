import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBudgetActionRequestSchema, UpdateBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction: t.procedure
    .input(UpdateBudgetActionRequestSchema)
    .output(UpdateBudgetActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
