import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActivityOptionsSchema,
  ActivityTypeSchema,
  BatchOperationCancellationSchema,
  BatchOperationDeletionSchema,
  BatchOperationResetActivitiesSchema,
  BatchOperationResetSchema,
  BatchOperationSignalSchema,
  BatchOperationTerminationSchema,
  BatchOperationUnpauseActivitiesSchema,
  BatchOperationUpdateActivityOptionsSchema,
  BatchOperationUpdateWorkflowExecutionOptionsSchema,
  CallbackSchema,
  ComputeConfigScalingGroupUpdateSchema,
  ComputeConfigSchema,
  CountActivityExecutionsResponseSchema,
  CountNexusOperationExecutionsResponseSchema,
  CountSchedulesResponseSchema,
  CountWorkflowExecutionsResponseSchema,
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  CreateScheduleResponseSchema,
  CreateWorkerDeploymentResponseSchema,
  CreateWorkerDeploymentVersionResponseSchema,
  CreateWorkflowRuleResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DeleteScheduleResponseSchema,
  DeleteWorkerDeploymentResponseSchema,
  DeleteWorkerDeploymentVersionResponseSchema,
  DeleteWorkflowRuleResponseSchema,
  DeploymentSchema,
  DescribeActivityExecutionResponseSchema,
  DescribeBatchOperationResponseSchema,
  DescribeDeploymentResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeNexusOperationExecutionResponseSchema,
  DescribeScheduleResponseSchema,
  DescribeTaskQueueResponseSchema,
  DescribeWorkerDeploymentResponseSchema,
  DescribeWorkerDeploymentVersionResponseSchema,
  DescribeWorkerResponseSchema,
  DescribeWorkflowExecutionResponseSchema,
  DescribeWorkflowRuleResponseSchema,
  EndpointSpecSchema,
  FailureSchema,
  FetchWorkerConfigResponseSchema,
  GetClusterInfoResponseSchema,
  GetCurrentDeploymentResponseSchema,
  GetDeploymentReachabilityResponseSchema,
  GetNexusEndpointResponseSchema,
  GetSystemInfoResponseSchema,
  GetWorkerBuildIdCompatibilityResponseSchema,
  GetWorkerTaskReachabilityResponseSchema,
  GetWorkerVersioningRulesResponseSchema,
  GetWorkflowExecutionHistoryResponseSchema,
  GetWorkflowExecutionHistoryReverseResponseSchema,
  HeaderSchema,
  LinkSchema,
  ListActivityExecutionsResponseSchema,
  ListArchivedWorkflowExecutionsResponseSchema,
  ListBatchOperationsResponseSchema,
  ListDeploymentsResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListNexusOperationExecutionsResponseSchema,
  ListScheduleMatchingTimesResponseSchema,
  ListSchedulesResponseSchema,
  ListSearchAttributesResponseSchema,
  ListWorkerDeploymentsResponseSchema,
  ListWorkersResponseSchema,
  ListWorkflowExecutionsResponseSchema,
  ListWorkflowRulesResponseSchema,
  MemoSchema,
  NamespaceConfigSchema,
  NamespaceReplicationConfigSchema,
  OnConflictOptionsSchema,
  PatchScheduleResponseSchema,
  PauseActivityExecutionResponseSchema,
  PauseActivityResponseSchema,
  PauseWorkflowExecutionResponseSchema,
  PayloadSchema,
  PayloadsSchema,
  PollActivityExecutionResponseSchema,
  PollNexusOperationExecutionResponseSchema,
  PostResetOperationSchema,
  PrioritySchema,
  QueryWorkflowResponseSchema,
  RecordActivityTaskHeartbeatByIdResponseSchema,
  RecordActivityTaskHeartbeatResponseSchema,
  RecordWorkerHeartbeatResponseSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  RequestCancelActivityExecutionResponseSchema,
  RequestCancelNexusOperationExecutionResponseSchema,
  RequestCancelWorkflowExecutionResponseSchema,
  RequestSchema,
  ResetActivityExecutionResponseSchema,
  ResetActivityResponseSchema,
  ResetWorkflowExecutionResponseSchema,
  RespondActivityTaskCanceledByIdResponseSchema,
  RespondActivityTaskCanceledResponseSchema,
  RespondActivityTaskCompletedByIdResponseSchema,
  RespondActivityTaskCompletedResponseSchema,
  RespondActivityTaskFailedByIdResponseSchema,
  RespondActivityTaskFailedResponseSchema,
  RetryPolicySchema,
  SchedulePatchSchema,
  ScheduleSchema,
  SearchAttributesSchema,
  SetCurrentDeploymentResponseSchema,
  SetWorkerDeploymentCurrentVersionResponseSchema,
  SetWorkerDeploymentManagerResponseSchema,
  SetWorkerDeploymentRampingVersionResponseSchema,
  SignalWithStartWorkflowExecutionResponseSchema,
  SignalWorkflowExecutionResponseSchema,
  StartActivityExecutionResponseSchema,
  StartBatchOperationResponseSchema,
  StartNexusOperationExecutionResponseSchema,
  StartWorkflowExecutionResponseSchema,
  StopBatchOperationResponseSchema,
  TaskQueueSchema,
  TerminateActivityExecutionResponseSchema,
  TerminateNexusOperationExecutionResponseSchema,
  TerminateWorkflowExecutionResponseSchema,
  TimeSkippingConfigSchema,
  TriggerWorkflowRuleResponseSchema,
  UnpauseActivityExecutionResponseSchema,
  UnpauseActivityResponseSchema,
  UnpauseWorkflowExecutionResponseSchema,
  UpdateActivityExecutionOptionsResponseSchema,
  UpdateActivityOptionsResponseSchema,
  UpdateDeploymentMetadataSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointResponseSchema,
  UpdateScheduleResponseSchema,
  UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
  UpdateTaskQueueConfigResponseSchema,
  UpdateWorkerConfigResponseSchema,
  UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  UpdateWorkerDeploymentVersionMetadataResponseSchema,
  UpdateWorkflowExecutionOptionsResponseSchema,
  UpdateWorkflowExecutionResponseSchema,
  UserMetadataSchema,
  ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  VersioningOverrideSchema,
  WaitPolicySchema,
  WorkerConfigSchema,
  WorkerDeploymentOptionsSchema,
  WorkerDeploymentVersionSchema,
  WorkerHeartbeatSchema,
  WorkerSelectorSchema,
  WorkerVersionStampSchema,
  WorkflowExecutionOptionsSchema,
  WorkflowExecutionSchema,
  WorkflowQuerySchema,
  WorkflowRuleSpecSchema,
  WorkflowTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ClusterInfo: t.procedure
    .output(Schema.toStandardSchemaV1(GetClusterInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Namespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          'namespaceFilter.includeDeleted': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNamespacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Namespaces: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          id: Schema.optionalKey(Schema.String),
          weakConsistency: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeNamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListActivityExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          execution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description: 'Execution info of the workflow which scheduled this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only the activity with this ID will be paused.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to pause the activity.' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe pause requests.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PauseActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          execution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description: 'Execution info of the workflow which scheduled this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Only activity with this ID will be reset.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reset all running activities with of this type.',
            }),
          ),
          matchAll: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Reset all running activities.' }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            }),
          ),
          keepPaused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If activity is paused, it will remain paused after reset',
            }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            }),
          ),
          restoreOriginalOptions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          execution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description: 'Execution info of the workflow which scheduled this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only the activity with this ID will be unpaused.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unpause all running activities with of this type.',
            }),
          ),
          unpauseAll: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Unpause all running activities.' }),
          ),
          resetAttempts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the number of attempts.',
            }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the heartbeat details.',
            }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, the activity will start at a random time within the specified jitter duration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnpauseActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          execution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description: 'Execution info of the workflow which scheduled this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
          activityOptions: Schema.optionalKey(
            ActivityOptionsSchema.annotate({
              description:
                'Activity options. Partial updates are accepted and controlled by update_mask',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Controls which fields from `activity_options` will be applied',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Only activity with this ID will be updated.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Update all running activities of this type.' }),
          ),
          matchAll: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Update all running activities.' }),
          ),
          restoreOriginal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActivityOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(Schema.String),
          includeInput: Schema.optionalKey(Schema.Boolean),
          includeOutcome: Schema.optionalKey(Schema.Boolean),
          longPollToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeActivityExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for this start request. Typically UUIDv4.',
            }),
          ),
          activityType: Schema.optionalKey(
            ActivityTypeSchema.annotate({
              description:
                'The type of the activity, a string that corresponds to a registered activity on a worker.',
            }),
          ),
          taskQueue: Schema.optionalKey(
            TaskQueueSchema.annotate({ description: 'Task queue to schedule this activity on.' }),
          ),
          scheduleToCloseTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          scheduleToStartTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          startToCloseTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          heartbeatTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description: 'Maximum permitted time between successful worker heartbeats.',
            }),
          ),
          retryPolicy: Schema.optionalKey(
            RetryPolicySchema.annotate({
              description:
                'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
            }),
          ),
          input: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Serialized arguments to the activity. These are passed as arguments to the activity function.',
            }),
          ),
          idReusePolicy: Schema.optionalKey(
            Schema.Literals([
              'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
              'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
            ]).annotate({
              description:
                'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
            }),
          ),
          idConflictPolicy: Schema.optionalKey(
            Schema.Literals([
              'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
              'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
              'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
            ]).annotate({
              description:
                'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
            }),
          ),
          searchAttributes: Schema.optionalKey(
            SearchAttributesSchema.annotate({ description: 'Search attributes for indexing.' }),
          ),
          header: Schema.optionalKey(
            HeaderSchema.annotate({
              description: 'Header for context propagation and tracing purposes.',
            }),
          ),
          userMetadata: Schema.optionalKey(
            UserMetadataSchema.annotate({
              description:
                'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
            }),
          ),
          priority: Schema.optionalKey(
            PrioritySchema.annotate({ description: 'Priority metadata.' }),
          ),
          completionCallbacks: Schema.optionalKey(
            Schema.Array(CallbackSchema).annotate({
              description:
                "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description:
                'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
            }),
          ),
          onConflictOptions: Schema.optionalKey(
            OnConflictOptionsSchema.annotate({
              description:
                'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
            }),
          ),
          startDelay: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Activity run ID, targets the latest run if run_id is empty.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client.' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe cancellation requests.' }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestCancelActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          result: Schema.optionalKey(
            PayloadsSchema.annotate({ description: 'The serialized result of activity execution' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdFail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          failure: Schema.optionalKey(
            FailureSchema.annotate({ description: 'Detailed failure information' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          lastHeartbeatDetails: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Additional details to be stored as last activity heartbeat',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Arbitrary data, of which the most recent call is kept, to store for this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcome: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PollActivityExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to pause the activity.' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe pause requests.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            }),
          ),
          keepPaused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If activity is paused, it will remain paused after reset',
            }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            }),
          ),
          restoreOriginalOptions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized additional information to attach to the cancellation',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          deploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description: 'Worker deployment options that user has set in the worker.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Activity run ID, targets the latest run if run_id is empty.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client.' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe termination requests.' }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminateActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          resetAttempts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the number of attempts.',
            }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the heartbeat details.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to unpause the activity.' }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, the activity will start at a random time within the specified jitter duration.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          activityId: Schema.String,
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            }),
          ),
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
          activityOptions: Schema.optionalKey(
            ActivityOptionsSchema.annotate({
              description:
                'Activity options. Partial updates are accepted and controlled by update_mask',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Controls which fields from `activity_options` will be applied',
            }),
          ),
          restoreOriginal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task token as received in `PollActivityTaskQueueResponse`',
            }),
          ),
          result: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'The result of successfully executing the activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            }),
          ),
          workerVersion: Schema.optionalKey(
            WorkerVersionStampSchema.annotate({
              description:
                "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            }),
          ),
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({
              description:
                'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            }),
          ),
          deploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description: 'Worker deployment options that user has set in the worker.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCompletedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivityCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, query: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountActivityExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityFail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task token as received in `PollActivityTaskQueueResponse`',
            }),
          ),
          failure: Schema.optionalKey(
            FailureSchema.annotate({ description: 'Detailed failure information' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            }),
          ),
          lastHeartbeatDetails: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Additional details to be stored as last activity heartbeat',
            }),
          ),
          workerVersion: Schema.optionalKey(
            WorkerVersionStampSchema.annotate({
              description:
                "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            }),
          ),
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({
              description:
                'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            }),
          ),
          deploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description: 'Worker deployment options that user has set in the worker.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskFailedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityHeartbeat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task token as received in `PollActivityTaskQueueResponse`',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Arbitrary data, of which the most recent call is kept, to store for this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityResolveAsCanceled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task token as received in `PollActivityTaskQueueResponse`',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized additional information to attach to the cancellation',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            }),
          ),
          workerVersion: Schema.optionalKey(
            WorkerVersionStampSchema.annotate({
              description:
                "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            }),
          ),
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({
              description:
                'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            }),
          ),
          deploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description: 'Worker deployment options that user has set in the worker.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCanceledResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceArchivedWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListArchivedWorkflowExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBatchOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, jobId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DescribeBatchOperationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          jobId: Schema.String,
          visibilityQuery: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to perform the batch operation' }),
          ),
          executions: Schema.optionalKey(
            Schema.Array(WorkflowExecutionSchema).annotate({
              description:
                'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
            }),
          ),
          maxOperationsPerSecond: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
            }),
          ),
          terminationOperation: Schema.optionalKey(BatchOperationTerminationSchema),
          signalOperation: Schema.optionalKey(BatchOperationSignalSchema),
          cancellationOperation: Schema.optionalKey(BatchOperationCancellationSchema),
          deletionOperation: Schema.optionalKey(BatchOperationDeletionSchema),
          resetOperation: Schema.optionalKey(BatchOperationResetSchema),
          updateWorkflowOptionsOperation: Schema.optionalKey(
            BatchOperationUpdateWorkflowExecutionOptionsSchema,
          ),
          unpauseActivitiesOperation: Schema.optionalKey(BatchOperationUnpauseActivitiesSchema),
          resetActivitiesOperation: Schema.optionalKey(BatchOperationResetActivitiesSchema),
          updateActivityOptionsOperation: Schema.optionalKey(
            BatchOperationUpdateActivityOptionsSchema,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartBatchOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          jobId: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to stop a batch operation' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identity of the operator' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopBatchOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment.series_name': Schema.String,
          deployment: Schema.optionalKey(DeploymentSchema),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
          updateMetadata: Schema.optionalKey(
            UpdateDeploymentMetadataSchema.annotate({
              description:
                'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetCurrentDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, seriesName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCurrentDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          seriesName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment.series_name': Schema.String,
          'deployment.build_id': Schema.String,
          'deployment.seriesName': Schema.optionalKey(Schema.String),
          'deployment.buildId': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment.series_name': Schema.String,
            'deployment.build_id': Schema.String,
            'deployment.seriesName': Schema.optionalKey(Schema.String),
            'deployment.buildId': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetDeploymentReachabilityResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceNexusOperationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, query: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountNexusOperationExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNexusOperationExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          operationId: Schema.String,
          runId: Schema.optionalKey(Schema.String),
          includeInput: Schema.optionalKey(Schema.Boolean),
          includeOutcome: Schema.optionalKey(Schema.Boolean),
          longPollToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeNexusOperationExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          operationId: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
            }),
          ),
          endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
            }),
          ),
          service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
          operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
          scheduleToCloseTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          scheduleToStartTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          startToCloseTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            }),
          ),
          input: Schema.optionalKey(
            PayloadSchema.annotate({
              description: 'Serialized input to the operation. Passed as the request payload.',
            }),
          ),
          idReusePolicy: Schema.optionalKey(
            Schema.Literals([
              'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
              'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
            ]).annotate({
              description:
                'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
            }),
          ),
          idConflictPolicy: Schema.optionalKey(
            Schema.Literals([
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
            ]).annotate({
              description:
                'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
            }),
          ),
          searchAttributes: Schema.optionalKey(
            SearchAttributesSchema.annotate({ description: 'Search attributes for indexing.' }),
          ),
          nexusHeader: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
            }),
          ),
          userMetadata: Schema.optionalKey(
            UserMetadataSchema.annotate({
              description:
                'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartNexusOperationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          operationId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Operation run ID, targets the latest run if empty.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe cancellation requests.' }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          operationId: Schema.String,
          runId: Schema.optionalKey(Schema.String),
          waitStage: Schema.optionalKey(
            Schema.Literals([
              'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
              'NEXUS_OPERATION_WAIT_STAGE_STARTED',
              'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PollNexusOperationExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          operationId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Operation run ID, targets the latest run if empty.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe termination requests.' }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Reason for requesting the termination, recorded in the operation's result failure outcome.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminateNexusOperationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceScheduleCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, query: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          maximumPageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          scheduleId: Schema.String,
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule spec, policies, action, and initial state.',
            }),
          ),
          initialPatch: Schema.optionalKey(
            SchedulePatchSchema.annotate({
              description: 'Optional initial patch (e.g. to run the action once immediately).',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this create request for idempotence. Typically UUIDv4.',
            }),
          ),
          memo: Schema.optionalKey(
            MemoSchema.annotate({
              description: 'Memo and search attributes to attach to the schedule itself.',
            }),
          ),
          searchAttributes: Schema.optionalKey(SearchAttributesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          scheduleId: Schema.String,
          identity: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          scheduleId: Schema.String,
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScheduleMatchingTimesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          scheduleId: Schema.String,
          patch: Schema.optionalKey(SchedulePatchSchema),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this update request for idempotence. Typically UUIDv4.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatchScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          scheduleId: Schema.String,
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description:
                'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
            }),
          ),
          conflictToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this update request for idempotence. Typically UUIDv4.',
            }),
          ),
          searchAttributes: Schema.optionalKey(
            SearchAttributesSchema.annotate({
              description:
                'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
            }),
          ),
          memo: Schema.optionalKey(
            MemoSchema.annotate({
              description:
                'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSearchAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListSearchAttributesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskQueue: Schema.String,
          identity: Schema.optionalKey(Schema.String),
          taskQueueType: Schema.optionalKey(
            Schema.Literals([
              'TASK_QUEUE_TYPE_UNSPECIFIED',
              'TASK_QUEUE_TYPE_WORKFLOW',
              'TASK_QUEUE_TYPE_ACTIVITY',
              'TASK_QUEUE_TYPE_NEXUS',
            ]),
          ),
          updateQueueRateLimit: Schema.optionalKey(
            UpdateTaskQueueConfigRequestRateLimitUpdateSchema.annotate({
              description:
                'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
            }),
          ),
          updateFairnessKeyRateLimitDefault: Schema.optionalKey(
            UpdateTaskQueueConfigRequestRateLimitUpdateSchema.annotate({
              description:
                'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
            }),
          ),
          setFairnessWeightOverrides: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
            }),
          ),
          unsetFairnessWeightOverrides: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTaskQueueConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taskQueue: Schema.String,
          maxSets: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkerBuildIdCompatibilityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkerVersioningRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'task_queue.name': Schema.String,
          'taskQueue.name': Schema.optionalKey(Schema.String),
          'taskQueue.kind': Schema.optionalKey(
            Schema.Literals([
              'TASK_QUEUE_KIND_UNSPECIFIED',
              'TASK_QUEUE_KIND_NORMAL',
              'TASK_QUEUE_KIND_STICKY',
              'TASK_QUEUE_KIND_WORKER_COMMANDS',
            ]),
          ),
          'taskQueue.normalName': Schema.optionalKey(Schema.String),
          taskQueueType: Schema.optionalKey(
            Schema.Literals([
              'TASK_QUEUE_TYPE_UNSPECIFIED',
              'TASK_QUEUE_TYPE_WORKFLOW',
              'TASK_QUEUE_TYPE_ACTIVITY',
              'TASK_QUEUE_TYPE_NEXUS',
            ]),
          ),
          reportStats: Schema.optionalKey(Schema.Boolean),
          reportConfig: Schema.optionalKey(Schema.Boolean),
          includeTaskQueueStatus: Schema.optionalKey(Schema.Boolean),
          apiMode: Schema.optionalKey(
            Schema.Literals([
              'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED',
              'DESCRIBE_TASK_QUEUE_MODE_ENHANCED',
            ]),
          ),
          'versions.buildIds': Schema.optionalKey(Schema.Array(Schema.String)),
          'versions.unversioned': Schema.optionalKey(Schema.Boolean),
          'versions.allActive': Schema.optionalKey(Schema.Boolean),
          taskQueueTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          ),
          reportPollers: Schema.optionalKey(Schema.Boolean),
          reportTaskReachability: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeTaskQueueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          updateInfo: Schema.optionalKey(UpdateNamespaceInfoSchema),
          config: Schema.optionalKey(NamespaceConfigSchema),
          replicationConfig: Schema.optionalKey(NamespaceReplicationConfigSchema),
          securityToken: Schema.optionalKey(Schema.String),
          deleteBadBinary: Schema.optionalKey(Schema.String),
          promoteNamespace: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          deploymentVersion: Schema.optionalKey(
            WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
          ),
          computeConfig: Schema.optionalKey(
            ComputeConfigSchema.annotate({
              description:
                'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment_version.deployment_name': Schema.String,
            'deployment_version.build_id': Schema.String,
            version: Schema.optionalKey(Schema.String),
            'deploymentVersion.buildId': Schema.optionalKey(Schema.String),
            'deploymentVersion.deploymentName': Schema.optionalKey(Schema.String),
            reportTaskQueueStats: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DescribeWorkerDeploymentVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment_version.deployment_name': Schema.String,
            'deployment_version.build_id': Schema.String,
            version: Schema.optionalKey(Schema.String),
            'deploymentVersion.buildId': Schema.optionalKey(Schema.String),
            'deploymentVersion.deploymentName': Schema.optionalKey(Schema.String),
            skipDrainage: Schema.optionalKey(Schema.Boolean),
            identity: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeleteWorkerDeploymentVersionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment_version.deployment_name': Schema.String,
            'deployment_version.build_id': Schema.String,
            deploymentVersion: Schema.optionalKey(
              WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
            ),
            computeConfigScalingGroups: Schema.optionalKey(
              Schema.Record(Schema.String, ComputeConfigScalingGroupUpdateSchema).annotate({
                description:
                  'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
              }),
            ),
            removeComputeConfigScalingGroups: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
              }),
            ),
            identity: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional. The identity of the client who initiated this request.',
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment_version.deployment_name': Schema.String,
            'deployment_version.build_id': Schema.String,
            version: Schema.optionalKey(
              Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
            ),
            deploymentVersion: Schema.optionalKey(
              WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
            ),
            upsertEntries: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
            removeEntries: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of keys to remove from the metadata.',
              }),
            ),
            identity: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional. The identity of the client who initiated this request.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'deployment_version.deployment_name': Schema.String,
            'deployment_version.build_id': Schema.String,
            deploymentVersion: Schema.optionalKey(
              WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
            ),
            computeConfigScalingGroups: Schema.optionalKey(
              Schema.Record(Schema.String, ComputeConfigScalingGroupUpdateSchema).annotate({
                description:
                  'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
              }),
            ),
            removeComputeConfigScalingGroups: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
              }),
            ),
            identity: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional. The identity of the client who initiated this request.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceWorkerDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkerDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorkerDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          deploymentName: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this create request for idempotence. Typically UUIDv4.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkerDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          deploymentName: Schema.String,
          identity: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWorkerDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          deploymentName: Schema.String,
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated. Use `build_id`.' }),
          ),
          buildId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
            }),
          ),
          conflictToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
          ignoreMissingTaskQueues: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
            }),
          ),
          allowNoPollers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          deploymentName: Schema.String,
          managerIdentity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True will set `manager_identity` to `identity`.',
            }),
          ),
          conflictToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The identity of the client who initiated this request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetWorkerDeploymentManagerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          deploymentName: Schema.String,
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated. Use `build_id`.' }),
          ),
          buildId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Ramp percentage to set. Valid range: [0,100].' }),
          ),
          conflictToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
          ignoreMissingTaskQueues: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
            }),
          ),
          allowNoPollers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerTaskReachability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          buildIds: Schema.optionalKey(Schema.Array(Schema.String)),
          taskQueues: Schema.optionalKey(Schema.Array(Schema.String)),
          reachability: Schema.optionalKey(
            Schema.Literals([
              'TASK_REACHABILITY_UNSPECIFIED',
              'TASK_REACHABILITY_NEW_WORKFLOWS',
              'TASK_REACHABILITY_EXISTING_WORKFLOWS',
              'TASK_REACHABILITY_OPEN_WORKFLOWS',
              'TASK_REACHABILITY_CLOSED_WORKFLOWS',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkerTaskReachabilityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          includeSystemWorkers: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, workerInstanceKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorkerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersFetchConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for sending worker command, can be used for audit purpose.',
            }),
          ),
          selector: Schema.optionalKey(
            WorkerSelectorSchema.annotate({
              description:
                'Defines which workers should receive this command.\n only single worker is supported at this time.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource ID for routing. Contains the worker grouping key.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FetchWorkerConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersHeartbeat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          workerHeartbeat: Schema.optionalKey(Schema.Array(WorkerHeartbeatSchema)),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource ID for routing. Contains the worker grouping key.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordWorkerHeartbeatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersUpdateConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for sending worker command, can be used for audit purpose.',
            }),
          ),
          workerConfig: Schema.optionalKey(
            WorkerConfigSchema.annotate({
              description:
                'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Controls which fields from `worker_config` will be applied',
            }),
          ),
          selector: Schema.optionalKey(
            WorkerSelectorSchema.annotate({
              description: 'Defines which workers should receive this command.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource ID for routing. Contains the worker grouping key.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkerConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, query: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountWorkflowExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          spec: Schema.optionalKey(
            WorkflowRuleSpecSchema.annotate({ description: 'The rule specification .' }),
          ),
          forceScan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Used to de-dupe requests. Typically should be UUID.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identity of the actor who created the rule. Will be stored with the rule.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rule description.Will be stored with the rule.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkflowRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, ruleId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorkflowRuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, ruleId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DeleteWorkflowRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorkflowExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
          maximumPageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          waitNewEvent: Schema.optionalKey(Schema.Boolean),
          historyEventFilterType: Schema.optionalKey(
            Schema.Literals([
              'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
              'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
              'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
            ]),
          ),
          skipArchival: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
          maximumPageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryReverseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          'query.query_type': Schema.String,
          execution: Schema.optionalKey(WorkflowExecutionSchema),
          query: Schema.optionalKey(WorkflowQuerySchema),
          queryRejectCondition: Schema.optionalKey(
            Schema.Literals([
              'QUERY_REJECT_CONDITION_UNSPECIFIED',
              'QUERY_REJECT_CONDITION_NONE',
              'QUERY_REJECT_CONDITION_NOT_OPEN',
              'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
            ]).annotate({
              description:
                'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          execution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description: 'Execution info of the workflow which scheduled this activity',
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          spec: Schema.optionalKey(
            WorkflowRuleSpecSchema.annotate({
              description: 'Note: Rule ID and expiration date are not used in the trigger request.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          workflowType: Schema.optionalKey(WorkflowTypeSchema),
          taskQueue: Schema.optionalKey(TaskQueueSchema),
          input: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
            }),
          ),
          workflowExecutionTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Total workflow execution timeout including retries and continue as new.',
            }),
          ),
          workflowRunTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({ description: 'Timeout of a single workflow run.' }),
          ),
          workflowTaskTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({ description: 'Timeout of a single workflow task.' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for this start request. Typically UUIDv4.',
            }),
          ),
          workflowIdReusePolicy: Schema.optionalKey(
            Schema.Literals([
              'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
            ]).annotate({
              description:
                'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
            }),
          ),
          workflowIdConflictPolicy: Schema.optionalKey(
            Schema.Literals([
              'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
              'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
              'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
            ]).annotate({
              description:
                'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
            }),
          ),
          retryPolicy: Schema.optionalKey(
            RetryPolicySchema.annotate({
              description:
                'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
            }),
          ),
          cronSchedule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
            }),
          ),
          memo: Schema.optionalKey(MemoSchema),
          searchAttributes: Schema.optionalKey(SearchAttributesSchema),
          header: Schema.optionalKey(HeaderSchema),
          requestEagerExecution: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
            }),
          ),
          continuedFailure: Schema.optionalKey(
            FailureSchema.annotate({
              description:
                'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
            }),
          ),
          lastCompletionResult: Schema.optionalKey(PayloadsSchema),
          workflowStartDelay: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
            }),
          ),
          completionCallbacks: Schema.optionalKey(
            Schema.Array(CallbackSchema).annotate({
              description:
                "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
            }),
          ),
          userMetadata: Schema.optionalKey(
            UserMetadataSchema.annotate({
              description:
                'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description: 'Links to be associated with the workflow.',
            }),
          ),
          versioningOverride: Schema.optionalKey(
            VersioningOverrideSchema.annotate({
              description:
                'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
            }),
          ),
          onConflictOptions: Schema.optionalKey(
            OnConflictOptionsSchema.annotate({
              description:
                "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
            }),
          ),
          priority: Schema.optionalKey(
            PrioritySchema.annotate({ description: 'Priority metadata' }),
          ),
          eagerWorkerDeploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description:
                'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
            }),
          ),
          timeSkippingConfig: Schema.optionalKey(
            TimeSkippingConfigSchema.annotate({
              description: 'Time-skipping configuration. If not set, time skipping is disabled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          result: Schema.optionalKey(
            PayloadsSchema.annotate({ description: 'The serialized result of activity execution' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          failure: Schema.optionalKey(
            FailureSchema.annotate({ description: 'Detailed failure information' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          lastHeartbeatDetails: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Additional details to be stored as last activity heartbeat',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Arbitrary data, of which the most recent call is kept, to store for this activity',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to pause the activity.' }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe pause requests.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            }),
          ),
          keepPaused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If activity is paused, it will remain paused after reset',
            }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            }),
          ),
          restoreOriginalOptions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            }),
          ),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized additional information to attach to the cancellation',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          deploymentOptions: Schema.optionalKey(
            WorkerDeploymentOptionsSchema.annotate({
              description: 'Worker deployment options that user has set in the worker.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          resetAttempts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the number of attempts.',
            }),
          ),
          resetHeartbeat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Providing this flag will also reset the heartbeat details.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to unpause the activity.' }),
          ),
          jitter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'If set, the activity will start at a random time within the specified jitter duration.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Run ID of the workflow or standalone activity.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request',
            }),
          ),
          activityOptions: Schema.optionalKey(
            ActivityOptionsSchema.annotate({
              description:
                'Activity options. Partial updates are accepted and controlled by update_mask',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Controls which fields from `activity_options` will be applied',
            }),
          ),
          restoreOriginal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to pause the workflow execution.' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PauseWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          signalName: Schema.String,
          workflowType: Schema.optionalKey(WorkflowTypeSchema),
          taskQueue: Schema.optionalKey(
            TaskQueueSchema.annotate({
              description: 'The task queue to start this workflow on, if it will be started',
            }),
          ),
          input: Schema.optionalKey(
            PayloadsSchema.annotate({
              description:
                'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
            }),
          ),
          workflowExecutionTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description: 'Total workflow execution timeout including retries and continue as new',
            }),
          ),
          workflowRunTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({ description: 'Timeout of a single workflow run' }),
          ),
          workflowTaskTimeout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({ description: 'Timeout of a single workflow task' }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe signal w/ start requests' }),
          ),
          workflowIdReusePolicy: Schema.optionalKey(
            Schema.Literals([
              'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
            ]).annotate({
              description:
                'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
            }),
          ),
          workflowIdConflictPolicy: Schema.optionalKey(
            Schema.Literals([
              'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
              'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
              'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
            ]).annotate({
              description:
                'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
            }),
          ),
          signalInput: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized value(s) to provide with the signal',
            }),
          ),
          control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
          retryPolicy: Schema.optionalKey(
            RetryPolicySchema.annotate({ description: 'Retry policy for the workflow' }),
          ),
          cronSchedule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
            }),
          ),
          memo: Schema.optionalKey(MemoSchema),
          searchAttributes: Schema.optionalKey(SearchAttributesSchema),
          header: Schema.optionalKey(HeaderSchema),
          workflowStartDelay: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
            ).annotate({
              description:
                'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
            }),
          ),
          userMetadata: Schema.optionalKey(
            UserMetadataSchema.annotate({
              description:
                'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description:
                'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
            }),
          ),
          versioningOverride: Schema.optionalKey(
            VersioningOverrideSchema.annotate({
              description:
                'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
            }),
          ),
          priority: Schema.optionalKey(
            PrioritySchema.annotate({ description: 'Priority metadata' }),
          ),
          timeSkippingConfig: Schema.optionalKey(
            TimeSkippingConfigSchema.annotate({
              description: 'Time-skipping configuration. If not set, time skipping is disabled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          runId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identity of the client who initiated this request.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason to unpause the workflow execution.' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnpauseWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe cancellation requests' }),
          ),
          firstExecutionRunId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason for requesting the cancellation' }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description: 'Links to be associated with the WorkflowExecutionCanceled event.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          workflowExecution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description:
                'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
            }),
          ),
          reason: Schema.optionalKey(Schema.String),
          workflowTaskFinishEventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe reset requests' }),
          ),
          resetReapplyType: Schema.optionalKey(
            Schema.Literals([
              'RESET_REAPPLY_TYPE_UNSPECIFIED',
              'RESET_REAPPLY_TYPE_SIGNAL',
              'RESET_REAPPLY_TYPE_NONE',
              'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
            ]).annotate({
              description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL',
            }),
          ),
          resetReapplyExcludeTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
                'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
                'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
                'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
                'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
              ]),
            ).annotate({ description: 'Event types not to be reapplied' }),
          ),
          postResetOperations: Schema.optionalKey(
            Schema.Array(PostResetOperationSchema).annotate({
              description:
                'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          signalName: Schema.String,
          workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
          input: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized value(s) to provide with the signal',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to de-dupe sent signals' }),
          ),
          control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
          header: Schema.optionalKey(
            HeaderSchema.annotate({
              description:
                'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description: 'Links to be associated with the WorkflowExecutionSignaled event.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignalWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
          reason: Schema.optionalKey(Schema.String),
          details: Schema.optionalKey(
            PayloadsSchema.annotate({
              description: 'Serialized additional information to attach to the termination event',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identity of the worker/client' }),
          ),
          firstExecutionRunId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(LinkSchema).annotate({
              description: 'Links to be associated with the WorkflowExecutionTerminated event.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminateWorkflowExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          workflowExecution: Schema.optionalKey(
            WorkflowExecutionSchema.annotate({
              description:
                'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
            }),
          ),
          workflowExecutionOptions: Schema.optionalKey(
            WorkflowExecutionOptionsSchema.annotate({
              description:
                'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
            }),
          ),
          identity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The identity of the client who initiated this request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            namespace: Schema.String,
            'workflow_execution.workflow_id': Schema.String,
            'request.input.name': Schema.String,
            workflowExecution: Schema.optionalKey(
              WorkflowExecutionSchema.annotate({
                description:
                  'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
              }),
            ),
            firstExecutionRunId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
              }),
            ),
            waitPolicy: Schema.optionalKey(
              WaitPolicySchema.annotate({
                description:
                  "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
              }),
            ),
            request: Schema.optionalKey(
              RequestSchema.annotate({
                description:
                  'The request information that will be delivered all the way down to the\n Workflow Execution.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UpdateWorkflowExecutionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NexusEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          nextPageToken: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNexusEndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NexusEndpointsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetNexusEndpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NexusEndpointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, version: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpointsIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Data version for this endpoint. Must match current version.',
            }),
          ),
          spec: Schema.optionalKey(EndpointSpecSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNexusEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemInfo: t.procedure
    .output(Schema.toStandardSchemaV1(GetSystemInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
