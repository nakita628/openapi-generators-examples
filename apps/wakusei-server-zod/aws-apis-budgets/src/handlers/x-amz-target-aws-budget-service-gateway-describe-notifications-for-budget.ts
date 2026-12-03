import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
