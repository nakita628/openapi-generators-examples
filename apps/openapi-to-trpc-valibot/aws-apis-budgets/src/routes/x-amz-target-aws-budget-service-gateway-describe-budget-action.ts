import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBudgetActionRequestSchema,
  DescribeBudgetActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction: t.procedure
    .input(DescribeBudgetActionRequestSchema)
    .output(DescribeBudgetActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
