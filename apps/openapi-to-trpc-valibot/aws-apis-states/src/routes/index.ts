import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSStepFunctionsCreateActivityRouter } from './x-amz-target-aws-step-functions-create-activity'
import { XAmzTargetAWSStepFunctionsCreateStateMachineRouter } from './x-amz-target-aws-step-functions-create-state-machine'
import { XAmzTargetAWSStepFunctionsCreateStateMachineAliasRouter } from './x-amz-target-aws-step-functions-create-state-machine-alias'
import { XAmzTargetAWSStepFunctionsDeleteActivityRouter } from './x-amz-target-aws-step-functions-delete-activity'
import { XAmzTargetAWSStepFunctionsDeleteStateMachineRouter } from './x-amz-target-aws-step-functions-delete-state-machine'
import { XAmzTargetAWSStepFunctionsDeleteStateMachineAliasRouter } from './x-amz-target-aws-step-functions-delete-state-machine-alias'
import { XAmzTargetAWSStepFunctionsDeleteStateMachineVersionRouter } from './x-amz-target-aws-step-functions-delete-state-machine-version'
import { XAmzTargetAWSStepFunctionsDescribeActivityRouter } from './x-amz-target-aws-step-functions-describe-activity'
import { XAmzTargetAWSStepFunctionsDescribeExecutionRouter } from './x-amz-target-aws-step-functions-describe-execution'
import { XAmzTargetAWSStepFunctionsDescribeMapRunRouter } from './x-amz-target-aws-step-functions-describe-map-run'
import { XAmzTargetAWSStepFunctionsDescribeStateMachineRouter } from './x-amz-target-aws-step-functions-describe-state-machine'
import { XAmzTargetAWSStepFunctionsDescribeStateMachineAliasRouter } from './x-amz-target-aws-step-functions-describe-state-machine-alias'
import { XAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionRouter } from './x-amz-target-aws-step-functions-describe-state-machine-for-execution'
import { XAmzTargetAWSStepFunctionsGetActivityTaskRouter } from './x-amz-target-aws-step-functions-get-activity-task'
import { XAmzTargetAWSStepFunctionsGetExecutionHistoryRouter } from './x-amz-target-aws-step-functions-get-execution-history'
import { XAmzTargetAWSStepFunctionsListActivitiesRouter } from './x-amz-target-aws-step-functions-list-activities'
import { XAmzTargetAWSStepFunctionsListExecutionsRouter } from './x-amz-target-aws-step-functions-list-executions'
import { XAmzTargetAWSStepFunctionsListMapRunsRouter } from './x-amz-target-aws-step-functions-list-map-runs'
import { XAmzTargetAWSStepFunctionsListStateMachineAliasesRouter } from './x-amz-target-aws-step-functions-list-state-machine-aliases'
import { XAmzTargetAWSStepFunctionsListStateMachineVersionsRouter } from './x-amz-target-aws-step-functions-list-state-machine-versions'
import { XAmzTargetAWSStepFunctionsListStateMachinesRouter } from './x-amz-target-aws-step-functions-list-state-machines'
import { XAmzTargetAWSStepFunctionsListTagsForResourceRouter } from './x-amz-target-aws-step-functions-list-tags-for-resource'
import { XAmzTargetAWSStepFunctionsPublishStateMachineVersionRouter } from './x-amz-target-aws-step-functions-publish-state-machine-version'
import { XAmzTargetAWSStepFunctionsSendTaskFailureRouter } from './x-amz-target-aws-step-functions-send-task-failure'
import { XAmzTargetAWSStepFunctionsSendTaskHeartbeatRouter } from './x-amz-target-aws-step-functions-send-task-heartbeat'
import { XAmzTargetAWSStepFunctionsSendTaskSuccessRouter } from './x-amz-target-aws-step-functions-send-task-success'
import { XAmzTargetAWSStepFunctionsStartExecutionRouter } from './x-amz-target-aws-step-functions-start-execution'
import { XAmzTargetAWSStepFunctionsStartSyncExecutionRouter } from './x-amz-target-aws-step-functions-start-sync-execution'
import { XAmzTargetAWSStepFunctionsStopExecutionRouter } from './x-amz-target-aws-step-functions-stop-execution'
import { XAmzTargetAWSStepFunctionsTagResourceRouter } from './x-amz-target-aws-step-functions-tag-resource'
import { XAmzTargetAWSStepFunctionsUntagResourceRouter } from './x-amz-target-aws-step-functions-untag-resource'
import { XAmzTargetAWSStepFunctionsUpdateMapRunRouter } from './x-amz-target-aws-step-functions-update-map-run'
import { XAmzTargetAWSStepFunctionsUpdateStateMachineRouter } from './x-amz-target-aws-step-functions-update-state-machine'
import { XAmzTargetAWSStepFunctionsUpdateStateMachineAliasRouter } from './x-amz-target-aws-step-functions-update-state-machine-alias'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSStepFunctionsCreateActivity: XAmzTargetAWSStepFunctionsCreateActivityRouter,
  XAmzTargetAWSStepFunctionsCreateStateMachine: XAmzTargetAWSStepFunctionsCreateStateMachineRouter,
  XAmzTargetAWSStepFunctionsCreateStateMachineAlias:
    XAmzTargetAWSStepFunctionsCreateStateMachineAliasRouter,
  XAmzTargetAWSStepFunctionsDeleteActivity: XAmzTargetAWSStepFunctionsDeleteActivityRouter,
  XAmzTargetAWSStepFunctionsDeleteStateMachine: XAmzTargetAWSStepFunctionsDeleteStateMachineRouter,
  XAmzTargetAWSStepFunctionsDeleteStateMachineAlias:
    XAmzTargetAWSStepFunctionsDeleteStateMachineAliasRouter,
  XAmzTargetAWSStepFunctionsDeleteStateMachineVersion:
    XAmzTargetAWSStepFunctionsDeleteStateMachineVersionRouter,
  XAmzTargetAWSStepFunctionsDescribeActivity: XAmzTargetAWSStepFunctionsDescribeActivityRouter,
  XAmzTargetAWSStepFunctionsDescribeExecution: XAmzTargetAWSStepFunctionsDescribeExecutionRouter,
  XAmzTargetAWSStepFunctionsDescribeMapRun: XAmzTargetAWSStepFunctionsDescribeMapRunRouter,
  XAmzTargetAWSStepFunctionsDescribeStateMachine:
    XAmzTargetAWSStepFunctionsDescribeStateMachineRouter,
  XAmzTargetAWSStepFunctionsDescribeStateMachineAlias:
    XAmzTargetAWSStepFunctionsDescribeStateMachineAliasRouter,
  XAmzTargetAWSStepFunctionsDescribeStateMachineForExecution:
    XAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionRouter,
  XAmzTargetAWSStepFunctionsGetActivityTask: XAmzTargetAWSStepFunctionsGetActivityTaskRouter,
  XAmzTargetAWSStepFunctionsGetExecutionHistory:
    XAmzTargetAWSStepFunctionsGetExecutionHistoryRouter,
  XAmzTargetAWSStepFunctionsListActivities: XAmzTargetAWSStepFunctionsListActivitiesRouter,
  XAmzTargetAWSStepFunctionsListExecutions: XAmzTargetAWSStepFunctionsListExecutionsRouter,
  XAmzTargetAWSStepFunctionsListMapRuns: XAmzTargetAWSStepFunctionsListMapRunsRouter,
  XAmzTargetAWSStepFunctionsListStateMachineAliases:
    XAmzTargetAWSStepFunctionsListStateMachineAliasesRouter,
  XAmzTargetAWSStepFunctionsListStateMachineVersions:
    XAmzTargetAWSStepFunctionsListStateMachineVersionsRouter,
  XAmzTargetAWSStepFunctionsListStateMachines: XAmzTargetAWSStepFunctionsListStateMachinesRouter,
  XAmzTargetAWSStepFunctionsListTagsForResource:
    XAmzTargetAWSStepFunctionsListTagsForResourceRouter,
  XAmzTargetAWSStepFunctionsPublishStateMachineVersion:
    XAmzTargetAWSStepFunctionsPublishStateMachineVersionRouter,
  XAmzTargetAWSStepFunctionsSendTaskFailure: XAmzTargetAWSStepFunctionsSendTaskFailureRouter,
  XAmzTargetAWSStepFunctionsSendTaskHeartbeat: XAmzTargetAWSStepFunctionsSendTaskHeartbeatRouter,
  XAmzTargetAWSStepFunctionsSendTaskSuccess: XAmzTargetAWSStepFunctionsSendTaskSuccessRouter,
  XAmzTargetAWSStepFunctionsStartExecution: XAmzTargetAWSStepFunctionsStartExecutionRouter,
  XAmzTargetAWSStepFunctionsStartSyncExecution: XAmzTargetAWSStepFunctionsStartSyncExecutionRouter,
  XAmzTargetAWSStepFunctionsStopExecution: XAmzTargetAWSStepFunctionsStopExecutionRouter,
  XAmzTargetAWSStepFunctionsTagResource: XAmzTargetAWSStepFunctionsTagResourceRouter,
  XAmzTargetAWSStepFunctionsUntagResource: XAmzTargetAWSStepFunctionsUntagResourceRouter,
  XAmzTargetAWSStepFunctionsUpdateMapRun: XAmzTargetAWSStepFunctionsUpdateMapRunRouter,
  XAmzTargetAWSStepFunctionsUpdateStateMachine: XAmzTargetAWSStepFunctionsUpdateStateMachineRouter,
  XAmzTargetAWSStepFunctionsUpdateStateMachineAlias:
    XAmzTargetAWSStepFunctionsUpdateStateMachineAliasRouter,
})
