import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountIdSchema,
  ActionIdSchema,
  BudgetNameSchema,
  CreateBudgetActionRequestSchema,
  CreateBudgetActionResponseSchema,
  CreateBudgetRequestSchema,
  CreateBudgetResponseSchema,
  CreateNotificationRequestSchema,
  CreateNotificationResponseSchema,
  CreateSubscriberRequestSchema,
  CreateSubscriberResponseSchema,
  DeleteBudgetActionRequestSchema,
  DeleteBudgetActionResponseSchema,
  DeleteBudgetRequestSchema,
  DeleteBudgetResponseSchema,
  DeleteNotificationRequestSchema,
  DeleteNotificationResponseSchema,
  DeleteSubscriberRequestSchema,
  DeleteSubscriberResponseSchema,
  DescribeBudgetActionHistoriesResponseSchema,
  DescribeBudgetActionRequestSchema,
  DescribeBudgetActionResponseSchema,
  DescribeBudgetActionsForAccountResponseSchema,
  DescribeBudgetActionsForBudgetResponseSchema,
  DescribeBudgetNotificationsForAccountResponseSchema,
  DescribeBudgetPerformanceHistoryResponseSchema,
  DescribeBudgetRequestSchema,
  DescribeBudgetResponseSchema,
  DescribeBudgetsResponseSchema,
  DescribeNotificationsForBudgetResponseSchema,
  DescribeSubscribersForNotificationResponseSchema,
  ExecuteBudgetActionRequestSchema,
  ExecuteBudgetActionResponseSchema,
  NotificationSchema,
  TimePeriodSchema,
  UpdateBudgetActionRequestSchema,
  UpdateBudgetActionResponseSchema,
  UpdateBudgetRequestSchema,
  UpdateBudgetResponseSchema,
  UpdateNotificationRequestSchema,
  UpdateNotificationResponseSchema,
  UpdateSubscriberRequestSchema,
  UpdateSubscriberResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSBudgetServiceGatewayCreateBudget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
      description:
        '<p>Creates a budget and, if included, notifications and subscribers. </p> <important> <p>Only one of <code>BudgetLimit</code> or <code>PlannedBudgetLimits</code> can be present in the syntax at one time. Use the syntax that matches your case. The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_CreateBudget.html#API_CreateBudget_Examples">Examples</a> section. </p> </important>',
      successDescription: 'Success',
    })
    .input(CreateBudgetRequestSchema)
    .output(CreateBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
      description: ' Creates a budget action. ',
      successDescription: 'Success',
    })
    .input(CreateBudgetActionRequestSchema)
    .output(CreateBudgetActionResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayCreateNotification: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
      description:
        'Creates a notification. You must create the budget before you create the associated notification.',
      successDescription: 'Success',
    })
    .input(CreateNotificationRequestSchema)
    .output(CreateNotificationResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayCreateSubscriber: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
      description:
        'Creates a subscriber. You must create the associated budget and notification before you create the subscriber.',
      successDescription: 'Success',
    })
    .input(CreateSubscriberRequestSchema)
    .output(CreateSubscriberResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
      description:
        '<p>Deletes a budget. You can delete your budget at any time.</p> <important> <p>Deleting a budget also deletes the notifications and subscribers that are associated with that budget.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteBudgetRequestSchema)
    .output(DeleteBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
      description: ' Deletes a budget action. ',
      successDescription: 'Success',
    })
    .input(DeleteBudgetActionRequestSchema)
    .output(DeleteBudgetActionResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDeleteNotification: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
      description:
        '<p>Deletes a notification.</p> <important> <p>Deleting a notification also deletes the subscribers that are associated with the notification.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteNotificationRequestSchema)
    .output(DeleteNotificationResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
      description:
        '<p>Deletes a subscriber.</p> <important> <p>Deleting the last subscriber to a notification also deletes the notification.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteSubscriberRequestSchema)
    .output(DeleteSubscriberResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
      description:
        '<p>Describes a budget.</p> <important> <p>The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_DescribeBudget.html#API_DescribeBudget_Examples">Examples</a> section. </p> </important>',
      successDescription: 'Success',
    })
    .input(DescribeBudgetRequestSchema)
    .output(DescribeBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
      description: ' Describes a budget action detail. ',
      successDescription: 'Success',
    })
    .input(DescribeBudgetActionRequestSchema)
    .output(DescribeBudgetActionResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
      description: ' Describes a budget action history detail. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        ActionId: z.intersection(
          ActionIdSchema,
          z
            .any()
            .meta({
              description:
                ' A system-generated universally unique identifier (UUID) for the action. ',
            }),
        ),
        TimePeriod: TimePeriodSchema.exactOptional(),
      }),
    )
    .output(DescribeBudgetActionHistoriesResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
      description: ' Describes all of the budget actions for an account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
      }),
    )
    .output(DescribeBudgetActionsForAccountResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
      description: ' Describes all of the budget actions for a budget. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
      }),
    )
    .output(DescribeBudgetActionsForBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
      description:
        ' Lists the budget names and notifications that are associated with an account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
      }),
    )
    .output(DescribeBudgetNotificationsForAccountResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
      description:
        "Describes the history for <code>DAILY</code>, <code>MONTHLY</code>, and <code>QUARTERLY</code> budgets. Budget history isn't available for <code>ANNUAL</code> budgets.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        TimePeriod: z
          .intersection(
            TimePeriodSchema,
            z
              .any()
              .meta({
                description:
                  'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBudgetPerformanceHistoryResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
      description:
        '<p>Lists the budgets that are associated with an account.</p> <important> <p>The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_DescribeBudgets.html#API_DescribeBudgets_Examples">Examples</a> section. </p> </important>',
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
                'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
            }),
        ),
      }),
    )
    .output(DescribeBudgetsResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget: oc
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
    .output(DescribeNotificationsForBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification: oc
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
    .output(DescribeSubscribersForNotificationResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
      description: ' Executes a budget action. ',
      successDescription: 'Success',
    })
    .input(ExecuteBudgetActionRequestSchema)
    .output(ExecuteBudgetActionResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
      description:
        '<p>Updates a budget. You can change every part of a budget except for the <code>budgetName</code> and the <code>calculatedSpend</code>. When you modify a budget, the <code>calculatedSpend</code> drops to zero until Amazon Web Services has new usage data to use for forecasting.</p> <important> <p>Only one of <code>BudgetLimit</code> or <code>PlannedBudgetLimits</code> can be present in the syntax at one time. Use the syntax that matches your case. The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_UpdateBudget.html#API_UpdateBudget_Examples">Examples</a> section. </p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateBudgetRequestSchema)
    .output(UpdateBudgetResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
      description: ' Updates a budget action. ',
      successDescription: 'Success',
    })
    .input(UpdateBudgetActionRequestSchema)
    .output(UpdateBudgetActionResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayUpdateNotification: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
      description: 'Updates a notification.',
      successDescription: 'Success',
    })
    .input(UpdateNotificationRequestSchema)
    .output(UpdateNotificationResponseSchema),
  postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
      description: 'Updates a subscriber.',
      successDescription: 'Success',
    })
    .input(UpdateSubscriberRequestSchema)
    .output(UpdateSubscriberResponseSchema),
}
