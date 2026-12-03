import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeSubscribersForNotificationResponseSchema,
  NotificationSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
