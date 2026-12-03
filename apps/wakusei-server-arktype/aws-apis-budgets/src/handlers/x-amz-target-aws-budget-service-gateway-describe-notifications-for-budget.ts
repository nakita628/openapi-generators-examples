import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: type(AccountIdSchema).and(
        type('unknown').describe(
          'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
        ),
      ),
      BudgetName: type(BudgetNameSchema).and(
        type('unknown').describe(
          'The name of the budget whose notifications you want descriptions of.',
        ),
      ),
    }),
  )
  .output(DescribeNotificationsForBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
