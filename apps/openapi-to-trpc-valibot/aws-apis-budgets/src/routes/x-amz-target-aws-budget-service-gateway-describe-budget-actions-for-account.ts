import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: AccountIdSchema,
      }),
    )
    .output(DescribeBudgetActionsForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
