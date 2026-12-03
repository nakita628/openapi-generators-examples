import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountIdSchema, DescribeBudgetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetsRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgets: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeBudgetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
