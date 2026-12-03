import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
          ),
        ),
      ]),
      BudgetName: v.intersect([
        BudgetNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the budget whose subscribers you want descriptions of.'),
        ),
      ]),
      Notification: v.intersect([
        NotificationSchema,
        v.pipe(v.any(), v.description('The notification whose subscribers you want to list.')),
      ]),
    }),
  )
  .output(DescribeSubscribersForNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
