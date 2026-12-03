import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeNotificationsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
            ),
          ),
        ]),
        BudgetName: v.intersect([
          BudgetNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the budget whose notifications you want descriptions of.'),
          ),
        ]),
      }),
    )
    .output(DescribeNotificationsForBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
