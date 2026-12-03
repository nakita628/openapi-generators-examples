import { initTRPC } from '@trpc/server'
import { ActionAttachInstancesRouter } from './action-attach-instances'
import { ActionAttachLoadBalancerTargetGroupsRouter } from './action-attach-load-balancer-target-groups'
import { ActionAttachLoadBalancersRouter } from './action-attach-load-balancers'
import { ActionAttachTrafficSourcesRouter } from './action-attach-traffic-sources'
import { ActionBatchDeleteScheduledActionRouter } from './action-batch-delete-scheduled-action'
import { ActionBatchPutScheduledUpdateGroupActionRouter } from './action-batch-put-scheduled-update-group-action'
import { ActionCancelInstanceRefreshRouter } from './action-cancel-instance-refresh'
import { ActionCompleteLifecycleActionRouter } from './action-complete-lifecycle-action'
import { ActionCreateAutoScalingGroupRouter } from './action-create-auto-scaling-group'
import { ActionCreateLaunchConfigurationRouter } from './action-create-launch-configuration'
import { ActionCreateOrUpdateTagsRouter } from './action-create-or-update-tags'
import { ActionDeleteAutoScalingGroupRouter } from './action-delete-auto-scaling-group'
import { ActionDeleteLaunchConfigurationRouter } from './action-delete-launch-configuration'
import { ActionDeleteLifecycleHookRouter } from './action-delete-lifecycle-hook'
import { ActionDeleteNotificationConfigurationRouter } from './action-delete-notification-configuration'
import { ActionDeletePolicyRouter } from './action-delete-policy'
import { ActionDeleteScheduledActionRouter } from './action-delete-scheduled-action'
import { ActionDeleteTagsRouter } from './action-delete-tags'
import { ActionDeleteWarmPoolRouter } from './action-delete-warm-pool'
import { ActionDescribeAccountLimitsRouter } from './action-describe-account-limits'
import { ActionDescribeAdjustmentTypesRouter } from './action-describe-adjustment-types'
import { ActionDescribeAutoScalingGroupsRouter } from './action-describe-auto-scaling-groups'
import { ActionDescribeAutoScalingInstancesRouter } from './action-describe-auto-scaling-instances'
import { ActionDescribeAutoScalingNotificationTypesRouter } from './action-describe-auto-scaling-notification-types'
import { ActionDescribeInstanceRefreshesRouter } from './action-describe-instance-refreshes'
import { ActionDescribeLaunchConfigurationsRouter } from './action-describe-launch-configurations'
import { ActionDescribeLifecycleHookTypesRouter } from './action-describe-lifecycle-hook-types'
import { ActionDescribeLifecycleHooksRouter } from './action-describe-lifecycle-hooks'
import { ActionDescribeLoadBalancerTargetGroupsRouter } from './action-describe-load-balancer-target-groups'
import { ActionDescribeLoadBalancersRouter } from './action-describe-load-balancers'
import { ActionDescribeMetricCollectionTypesRouter } from './action-describe-metric-collection-types'
import { ActionDescribeNotificationConfigurationsRouter } from './action-describe-notification-configurations'
import { ActionDescribePoliciesRouter } from './action-describe-policies'
import { ActionDescribeScalingActivitiesRouter } from './action-describe-scaling-activities'
import { ActionDescribeScalingProcessTypesRouter } from './action-describe-scaling-process-types'
import { ActionDescribeScheduledActionsRouter } from './action-describe-scheduled-actions'
import { ActionDescribeTagsRouter } from './action-describe-tags'
import { ActionDescribeTerminationPolicyTypesRouter } from './action-describe-termination-policy-types'
import { ActionDescribeTrafficSourcesRouter } from './action-describe-traffic-sources'
import { ActionDescribeWarmPoolRouter } from './action-describe-warm-pool'
import { ActionDetachInstancesRouter } from './action-detach-instances'
import { ActionDetachLoadBalancerTargetGroupsRouter } from './action-detach-load-balancer-target-groups'
import { ActionDetachLoadBalancersRouter } from './action-detach-load-balancers'
import { ActionDetachTrafficSourcesRouter } from './action-detach-traffic-sources'
import { ActionDisableMetricsCollectionRouter } from './action-disable-metrics-collection'
import { ActionEnableMetricsCollectionRouter } from './action-enable-metrics-collection'
import { ActionEnterStandbyRouter } from './action-enter-standby'
import { ActionExecutePolicyRouter } from './action-execute-policy'
import { ActionExitStandbyRouter } from './action-exit-standby'
import { ActionGetPredictiveScalingForecastRouter } from './action-get-predictive-scaling-forecast'
import { ActionPutLifecycleHookRouter } from './action-put-lifecycle-hook'
import { ActionPutNotificationConfigurationRouter } from './action-put-notification-configuration'
import { ActionPutScalingPolicyRouter } from './action-put-scaling-policy'
import { ActionPutScheduledUpdateGroupActionRouter } from './action-put-scheduled-update-group-action'
import { ActionPutWarmPoolRouter } from './action-put-warm-pool'
import { ActionRecordLifecycleActionHeartbeatRouter } from './action-record-lifecycle-action-heartbeat'
import { ActionResumeProcessesRouter } from './action-resume-processes'
import { ActionRollbackInstanceRefreshRouter } from './action-rollback-instance-refresh'
import { ActionSetDesiredCapacityRouter } from './action-set-desired-capacity'
import { ActionSetInstanceHealthRouter } from './action-set-instance-health'
import { ActionSetInstanceProtectionRouter } from './action-set-instance-protection'
import { ActionStartInstanceRefreshRouter } from './action-start-instance-refresh'
import { ActionSuspendProcessesRouter } from './action-suspend-processes'
import { ActionTerminateInstanceInAutoScalingGroupRouter } from './action-terminate-instance-in-auto-scaling-group'
import { ActionUpdateAutoScalingGroupRouter } from './action-update-auto-scaling-group'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAttachInstances: ActionAttachInstancesRouter,
  ActionAttachLoadBalancerTargetGroups: ActionAttachLoadBalancerTargetGroupsRouter,
  ActionAttachLoadBalancers: ActionAttachLoadBalancersRouter,
  ActionAttachTrafficSources: ActionAttachTrafficSourcesRouter,
  ActionBatchDeleteScheduledAction: ActionBatchDeleteScheduledActionRouter,
  ActionBatchPutScheduledUpdateGroupAction: ActionBatchPutScheduledUpdateGroupActionRouter,
  ActionCancelInstanceRefresh: ActionCancelInstanceRefreshRouter,
  ActionCompleteLifecycleAction: ActionCompleteLifecycleActionRouter,
  ActionCreateAutoScalingGroup: ActionCreateAutoScalingGroupRouter,
  ActionCreateLaunchConfiguration: ActionCreateLaunchConfigurationRouter,
  ActionCreateOrUpdateTags: ActionCreateOrUpdateTagsRouter,
  ActionDeleteAutoScalingGroup: ActionDeleteAutoScalingGroupRouter,
  ActionDeleteLaunchConfiguration: ActionDeleteLaunchConfigurationRouter,
  ActionDeleteLifecycleHook: ActionDeleteLifecycleHookRouter,
  ActionDeleteNotificationConfiguration: ActionDeleteNotificationConfigurationRouter,
  ActionDeletePolicy: ActionDeletePolicyRouter,
  ActionDeleteScheduledAction: ActionDeleteScheduledActionRouter,
  ActionDeleteTags: ActionDeleteTagsRouter,
  ActionDeleteWarmPool: ActionDeleteWarmPoolRouter,
  ActionDescribeAccountLimits: ActionDescribeAccountLimitsRouter,
  ActionDescribeAdjustmentTypes: ActionDescribeAdjustmentTypesRouter,
  ActionDescribeAutoScalingGroups: ActionDescribeAutoScalingGroupsRouter,
  ActionDescribeAutoScalingInstances: ActionDescribeAutoScalingInstancesRouter,
  ActionDescribeAutoScalingNotificationTypes: ActionDescribeAutoScalingNotificationTypesRouter,
  ActionDescribeInstanceRefreshes: ActionDescribeInstanceRefreshesRouter,
  ActionDescribeLaunchConfigurations: ActionDescribeLaunchConfigurationsRouter,
  ActionDescribeLifecycleHookTypes: ActionDescribeLifecycleHookTypesRouter,
  ActionDescribeLifecycleHooks: ActionDescribeLifecycleHooksRouter,
  ActionDescribeLoadBalancerTargetGroups: ActionDescribeLoadBalancerTargetGroupsRouter,
  ActionDescribeLoadBalancers: ActionDescribeLoadBalancersRouter,
  ActionDescribeMetricCollectionTypes: ActionDescribeMetricCollectionTypesRouter,
  ActionDescribeNotificationConfigurations: ActionDescribeNotificationConfigurationsRouter,
  ActionDescribePolicies: ActionDescribePoliciesRouter,
  ActionDescribeScalingActivities: ActionDescribeScalingActivitiesRouter,
  ActionDescribeScalingProcessTypes: ActionDescribeScalingProcessTypesRouter,
  ActionDescribeScheduledActions: ActionDescribeScheduledActionsRouter,
  ActionDescribeTags: ActionDescribeTagsRouter,
  ActionDescribeTerminationPolicyTypes: ActionDescribeTerminationPolicyTypesRouter,
  ActionDescribeTrafficSources: ActionDescribeTrafficSourcesRouter,
  ActionDescribeWarmPool: ActionDescribeWarmPoolRouter,
  ActionDetachInstances: ActionDetachInstancesRouter,
  ActionDetachLoadBalancerTargetGroups: ActionDetachLoadBalancerTargetGroupsRouter,
  ActionDetachLoadBalancers: ActionDetachLoadBalancersRouter,
  ActionDetachTrafficSources: ActionDetachTrafficSourcesRouter,
  ActionDisableMetricsCollection: ActionDisableMetricsCollectionRouter,
  ActionEnableMetricsCollection: ActionEnableMetricsCollectionRouter,
  ActionEnterStandby: ActionEnterStandbyRouter,
  ActionExecutePolicy: ActionExecutePolicyRouter,
  ActionExitStandby: ActionExitStandbyRouter,
  ActionGetPredictiveScalingForecast: ActionGetPredictiveScalingForecastRouter,
  ActionPutLifecycleHook: ActionPutLifecycleHookRouter,
  ActionPutNotificationConfiguration: ActionPutNotificationConfigurationRouter,
  ActionPutScalingPolicy: ActionPutScalingPolicyRouter,
  ActionPutScheduledUpdateGroupAction: ActionPutScheduledUpdateGroupActionRouter,
  ActionPutWarmPool: ActionPutWarmPoolRouter,
  ActionRecordLifecycleActionHeartbeat: ActionRecordLifecycleActionHeartbeatRouter,
  ActionResumeProcesses: ActionResumeProcessesRouter,
  ActionRollbackInstanceRefresh: ActionRollbackInstanceRefreshRouter,
  ActionSetDesiredCapacity: ActionSetDesiredCapacityRouter,
  ActionSetInstanceHealth: ActionSetInstanceHealthRouter,
  ActionSetInstanceProtection: ActionSetInstanceProtectionRouter,
  ActionStartInstanceRefresh: ActionStartInstanceRefreshRouter,
  ActionSuspendProcesses: ActionSuspendProcessesRouter,
  ActionTerminateInstanceInAutoScalingGroup: ActionTerminateInstanceInAutoScalingGroupRouter,
  ActionUpdateAutoScalingGroup: ActionUpdateAutoScalingGroupRouter,
})
