import { initTRPC } from '@trpc/server'
import { XAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsRouter } from './x-amz-target-simple-workflow-service-count-closed-workflow-executions'
import { XAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsRouter } from './x-amz-target-simple-workflow-service-count-open-workflow-executions'
import { XAmzTargetSimpleWorkflowServiceCountPendingActivityTasksRouter } from './x-amz-target-simple-workflow-service-count-pending-activity-tasks'
import { XAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksRouter } from './x-amz-target-simple-workflow-service-count-pending-decision-tasks'
import { XAmzTargetSimpleWorkflowServiceDeprecateActivityTypeRouter } from './x-amz-target-simple-workflow-service-deprecate-activity-type'
import { XAmzTargetSimpleWorkflowServiceDeprecateDomainRouter } from './x-amz-target-simple-workflow-service-deprecate-domain'
import { XAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeRouter } from './x-amz-target-simple-workflow-service-deprecate-workflow-type'
import { XAmzTargetSimpleWorkflowServiceDescribeActivityTypeRouter } from './x-amz-target-simple-workflow-service-describe-activity-type'
import { XAmzTargetSimpleWorkflowServiceDescribeDomainRouter } from './x-amz-target-simple-workflow-service-describe-domain'
import { XAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionRouter } from './x-amz-target-simple-workflow-service-describe-workflow-execution'
import { XAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeRouter } from './x-amz-target-simple-workflow-service-describe-workflow-type'
import { XAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryRouter } from './x-amz-target-simple-workflow-service-get-workflow-execution-history'
import { XAmzTargetSimpleWorkflowServiceListActivityTypesRouter } from './x-amz-target-simple-workflow-service-list-activity-types'
import { XAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsRouter } from './x-amz-target-simple-workflow-service-list-closed-workflow-executions'
import { XAmzTargetSimpleWorkflowServiceListDomainsRouter } from './x-amz-target-simple-workflow-service-list-domains'
import { XAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsRouter } from './x-amz-target-simple-workflow-service-list-open-workflow-executions'
import { XAmzTargetSimpleWorkflowServiceListTagsForResourceRouter } from './x-amz-target-simple-workflow-service-list-tags-for-resource'
import { XAmzTargetSimpleWorkflowServiceListWorkflowTypesRouter } from './x-amz-target-simple-workflow-service-list-workflow-types'
import { XAmzTargetSimpleWorkflowServicePollForActivityTaskRouter } from './x-amz-target-simple-workflow-service-poll-for-activity-task'
import { XAmzTargetSimpleWorkflowServicePollForDecisionTaskRouter } from './x-amz-target-simple-workflow-service-poll-for-decision-task'
import { XAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatRouter } from './x-amz-target-simple-workflow-service-record-activity-task-heartbeat'
import { XAmzTargetSimpleWorkflowServiceRegisterActivityTypeRouter } from './x-amz-target-simple-workflow-service-register-activity-type'
import { XAmzTargetSimpleWorkflowServiceRegisterDomainRouter } from './x-amz-target-simple-workflow-service-register-domain'
import { XAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeRouter } from './x-amz-target-simple-workflow-service-register-workflow-type'
import { XAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionRouter } from './x-amz-target-simple-workflow-service-request-cancel-workflow-execution'
import { XAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledRouter } from './x-amz-target-simple-workflow-service-respond-activity-task-canceled'
import { XAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedRouter } from './x-amz-target-simple-workflow-service-respond-activity-task-completed'
import { XAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedRouter } from './x-amz-target-simple-workflow-service-respond-activity-task-failed'
import { XAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedRouter } from './x-amz-target-simple-workflow-service-respond-decision-task-completed'
import { XAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionRouter } from './x-amz-target-simple-workflow-service-signal-workflow-execution'
import { XAmzTargetSimpleWorkflowServiceStartWorkflowExecutionRouter } from './x-amz-target-simple-workflow-service-start-workflow-execution'
import { XAmzTargetSimpleWorkflowServiceTagResourceRouter } from './x-amz-target-simple-workflow-service-tag-resource'
import { XAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionRouter } from './x-amz-target-simple-workflow-service-terminate-workflow-execution'
import { XAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeRouter } from './x-amz-target-simple-workflow-service-undeprecate-activity-type'
import { XAmzTargetSimpleWorkflowServiceUndeprecateDomainRouter } from './x-amz-target-simple-workflow-service-undeprecate-domain'
import { XAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeRouter } from './x-amz-target-simple-workflow-service-undeprecate-workflow-type'
import { XAmzTargetSimpleWorkflowServiceUntagResourceRouter } from './x-amz-target-simple-workflow-service-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutions:
    XAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsRouter,
  XAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutions:
    XAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsRouter,
  XAmzTargetSimpleWorkflowServiceCountPendingActivityTasks:
    XAmzTargetSimpleWorkflowServiceCountPendingActivityTasksRouter,
  XAmzTargetSimpleWorkflowServiceCountPendingDecisionTasks:
    XAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksRouter,
  XAmzTargetSimpleWorkflowServiceDeprecateActivityType:
    XAmzTargetSimpleWorkflowServiceDeprecateActivityTypeRouter,
  XAmzTargetSimpleWorkflowServiceDeprecateDomain:
    XAmzTargetSimpleWorkflowServiceDeprecateDomainRouter,
  XAmzTargetSimpleWorkflowServiceDeprecateWorkflowType:
    XAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeRouter,
  XAmzTargetSimpleWorkflowServiceDescribeActivityType:
    XAmzTargetSimpleWorkflowServiceDescribeActivityTypeRouter,
  XAmzTargetSimpleWorkflowServiceDescribeDomain:
    XAmzTargetSimpleWorkflowServiceDescribeDomainRouter,
  XAmzTargetSimpleWorkflowServiceDescribeWorkflowExecution:
    XAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionRouter,
  XAmzTargetSimpleWorkflowServiceDescribeWorkflowType:
    XAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeRouter,
  XAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistory:
    XAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryRouter,
  XAmzTargetSimpleWorkflowServiceListActivityTypes:
    XAmzTargetSimpleWorkflowServiceListActivityTypesRouter,
  XAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutions:
    XAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsRouter,
  XAmzTargetSimpleWorkflowServiceListDomains: XAmzTargetSimpleWorkflowServiceListDomainsRouter,
  XAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions:
    XAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsRouter,
  XAmzTargetSimpleWorkflowServiceListTagsForResource:
    XAmzTargetSimpleWorkflowServiceListTagsForResourceRouter,
  XAmzTargetSimpleWorkflowServiceListWorkflowTypes:
    XAmzTargetSimpleWorkflowServiceListWorkflowTypesRouter,
  XAmzTargetSimpleWorkflowServicePollForActivityTask:
    XAmzTargetSimpleWorkflowServicePollForActivityTaskRouter,
  XAmzTargetSimpleWorkflowServicePollForDecisionTask:
    XAmzTargetSimpleWorkflowServicePollForDecisionTaskRouter,
  XAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeat:
    XAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatRouter,
  XAmzTargetSimpleWorkflowServiceRegisterActivityType:
    XAmzTargetSimpleWorkflowServiceRegisterActivityTypeRouter,
  XAmzTargetSimpleWorkflowServiceRegisterDomain:
    XAmzTargetSimpleWorkflowServiceRegisterDomainRouter,
  XAmzTargetSimpleWorkflowServiceRegisterWorkflowType:
    XAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeRouter,
  XAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecution:
    XAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionRouter,
  XAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceled:
    XAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledRouter,
  XAmzTargetSimpleWorkflowServiceRespondActivityTaskCompleted:
    XAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedRouter,
  XAmzTargetSimpleWorkflowServiceRespondActivityTaskFailed:
    XAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedRouter,
  XAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompleted:
    XAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedRouter,
  XAmzTargetSimpleWorkflowServiceSignalWorkflowExecution:
    XAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionRouter,
  XAmzTargetSimpleWorkflowServiceStartWorkflowExecution:
    XAmzTargetSimpleWorkflowServiceStartWorkflowExecutionRouter,
  XAmzTargetSimpleWorkflowServiceTagResource: XAmzTargetSimpleWorkflowServiceTagResourceRouter,
  XAmzTargetSimpleWorkflowServiceTerminateWorkflowExecution:
    XAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionRouter,
  XAmzTargetSimpleWorkflowServiceUndeprecateActivityType:
    XAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeRouter,
  XAmzTargetSimpleWorkflowServiceUndeprecateDomain:
    XAmzTargetSimpleWorkflowServiceUndeprecateDomainRouter,
  XAmzTargetSimpleWorkflowServiceUndeprecateWorkflowType:
    XAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeRouter,
  XAmzTargetSimpleWorkflowServiceUntagResource: XAmzTargetSimpleWorkflowServiceUntagResourceRouter,
})
