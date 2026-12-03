import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
