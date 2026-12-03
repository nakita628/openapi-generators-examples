import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeNotificationsForBudgetResponseSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    description: 'Lists the notifications that are associated with a budget.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
