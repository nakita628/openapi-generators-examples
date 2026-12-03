import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBudgetRequestSchema, CreateBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateBudget: t.procedure
    .input(CreateBudgetRequestSchema)
    .output(CreateBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
