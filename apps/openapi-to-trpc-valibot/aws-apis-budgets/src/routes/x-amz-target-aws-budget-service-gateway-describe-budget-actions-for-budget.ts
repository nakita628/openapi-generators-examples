import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
      }),
    )
    .output(DescribeBudgetActionsForBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
