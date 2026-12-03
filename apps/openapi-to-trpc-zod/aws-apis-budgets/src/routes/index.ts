import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSBudgetServiceGatewayCreateBudgetRouter } from './x-amz-target-aws-budget-service-gateway-create-budget'
import { XAmzTargetAWSBudgetServiceGatewayCreateBudgetActionRouter } from './x-amz-target-aws-budget-service-gateway-create-budget-action'
import { XAmzTargetAWSBudgetServiceGatewayCreateNotificationRouter } from './x-amz-target-aws-budget-service-gateway-create-notification'
import { XAmzTargetAWSBudgetServiceGatewayCreateSubscriberRouter } from './x-amz-target-aws-budget-service-gateway-create-subscriber'
import { XAmzTargetAWSBudgetServiceGatewayDeleteBudgetRouter } from './x-amz-target-aws-budget-service-gateway-delete-budget'
import { XAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionRouter } from './x-amz-target-aws-budget-service-gateway-delete-budget-action'
import { XAmzTargetAWSBudgetServiceGatewayDeleteNotificationRouter } from './x-amz-target-aws-budget-service-gateway-delete-notification'
import { XAmzTargetAWSBudgetServiceGatewayDeleteSubscriberRouter } from './x-amz-target-aws-budget-service-gateway-delete-subscriber'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-action'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-action-histories'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-actions-for-account'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-actions-for-budget'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-notifications-for-account'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryRouter } from './x-amz-target-aws-budget-service-gateway-describe-budget-performance-history'
import { XAmzTargetAWSBudgetServiceGatewayDescribeBudgetsRouter } from './x-amz-target-aws-budget-service-gateway-describe-budgets'
import { XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetRouter } from './x-amz-target-aws-budget-service-gateway-describe-notifications-for-budget'
import { XAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationRouter } from './x-amz-target-aws-budget-service-gateway-describe-subscribers-for-notification'
import { XAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionRouter } from './x-amz-target-aws-budget-service-gateway-execute-budget-action'
import { XAmzTargetAWSBudgetServiceGatewayUpdateBudgetRouter } from './x-amz-target-aws-budget-service-gateway-update-budget'
import { XAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionRouter } from './x-amz-target-aws-budget-service-gateway-update-budget-action'
import { XAmzTargetAWSBudgetServiceGatewayUpdateNotificationRouter } from './x-amz-target-aws-budget-service-gateway-update-notification'
import { XAmzTargetAWSBudgetServiceGatewayUpdateSubscriberRouter } from './x-amz-target-aws-budget-service-gateway-update-subscriber'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSBudgetServiceGatewayCreateBudget:
    XAmzTargetAWSBudgetServiceGatewayCreateBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayCreateBudgetAction:
    XAmzTargetAWSBudgetServiceGatewayCreateBudgetActionRouter,
  XAmzTargetAWSBudgetServiceGatewayCreateNotification:
    XAmzTargetAWSBudgetServiceGatewayCreateNotificationRouter,
  XAmzTargetAWSBudgetServiceGatewayCreateSubscriber:
    XAmzTargetAWSBudgetServiceGatewayCreateSubscriberRouter,
  XAmzTargetAWSBudgetServiceGatewayDeleteBudget:
    XAmzTargetAWSBudgetServiceGatewayDeleteBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction:
    XAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionRouter,
  XAmzTargetAWSBudgetServiceGatewayDeleteNotification:
    XAmzTargetAWSBudgetServiceGatewayDeleteNotificationRouter,
  XAmzTargetAWSBudgetServiceGatewayDeleteSubscriber:
    XAmzTargetAWSBudgetServiceGatewayDeleteSubscriberRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudget:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeBudgets:
    XAmzTargetAWSBudgetServiceGatewayDescribeBudgetsRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget:
    XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification:
    XAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationRouter,
  XAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction:
    XAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionRouter,
  XAmzTargetAWSBudgetServiceGatewayUpdateBudget:
    XAmzTargetAWSBudgetServiceGatewayUpdateBudgetRouter,
  XAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction:
    XAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionRouter,
  XAmzTargetAWSBudgetServiceGatewayUpdateNotification:
    XAmzTargetAWSBudgetServiceGatewayUpdateNotificationRouter,
  XAmzTargetAWSBudgetServiceGatewayUpdateSubscriber:
    XAmzTargetAWSBudgetServiceGatewayUpdateSubscriberRouter,
})
