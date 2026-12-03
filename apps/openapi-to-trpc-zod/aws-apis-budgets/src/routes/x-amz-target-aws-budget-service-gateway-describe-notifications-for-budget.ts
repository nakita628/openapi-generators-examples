import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeNotificationsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: z.intersection(
          AccountIdSchema,
          z
            .any()
            .meta({
              description:
                'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
            }),
        ),
        BudgetName: z.intersection(
          BudgetNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the budget whose notifications you want descriptions of.',
            }),
        ),
      }),
    )
    .output(DescribeNotificationsForBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
