import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: z.intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
          }),
      ),
      BudgetName: z.intersection(
        BudgetNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the budget whose subscribers you want descriptions of.',
          }),
      ),
      Notification: z.intersection(
        NotificationSchema,
        z.any().meta({ description: 'The notification whose subscribers you want to list.' }),
      ),
    }),
  )
  .output(DescribeSubscribersForNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
