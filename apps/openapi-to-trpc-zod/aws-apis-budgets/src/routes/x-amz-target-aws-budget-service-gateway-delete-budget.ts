import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBudgetRequestSchema, DeleteBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudget: t.procedure
    .input(DeleteBudgetRequestSchema)
    .output(DeleteBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
