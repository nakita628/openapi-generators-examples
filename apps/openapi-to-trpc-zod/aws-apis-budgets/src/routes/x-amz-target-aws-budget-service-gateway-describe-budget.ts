import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeBudgetRequestSchema, DescribeBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudget: t.procedure
    .input(DescribeBudgetRequestSchema)
    .output(DescribeBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
