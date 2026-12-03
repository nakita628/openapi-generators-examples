import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeSubscribersForNotificationResponseSchema,
  NotificationSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    description: 'Lists the subscribers that are associated with a notification.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: type(AccountIdSchema).and(
        type('unknown').describe(
          'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
        ),
      ),
      BudgetName: type(BudgetNameSchema).and(
        type('unknown').describe(
          'The name of the budget whose subscribers you want descriptions of.',
        ),
      ),
      Notification: type(NotificationSchema).and(
        type('unknown').describe('The notification whose subscribers you want to list.'),
      ),
    }),
  )
  .output(DescribeSubscribersForNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
