import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBudgetActionRequestSchema, DeleteBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction: t.procedure
    .input(DeleteBudgetActionRequestSchema)
    .output(DeleteBudgetActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
