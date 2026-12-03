import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApiV1ClusterInfo: t.procedure.output(GetClusterInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Namespaces: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          'namespaceFilter.includeDeleted': v.boolean(),
        }),
      ),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Namespaces: t.procedure
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespace: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        id: v.optional(v.string()),
        weakConsistency: v.optional(v.boolean()),
      }),
    )
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivities: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedPause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        execution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description('Execution info of the workflow which scheduled this activity'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Only the activity with this ID will be paused.')),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
            ),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to pause the activity.'))),
        requestId: v.optional(v.pipe(v.string(), v.description('Used to de-dupe pause requests.'))),
      }),
    )
    .output(PauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedReset: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        execution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description('Execution info of the workflow which scheduled this activity'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Only activity with this ID will be reset.')),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('Reset all running activities with of this type.')),
        ),
        matchAll: v.optional(v.pipe(v.boolean(), v.description('Reset all running activities.'))),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            ),
          ),
        ),
        keepPaused: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If activity is paused, it will remain paused after reset'),
          ),
        ),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            ),
          ),
        ),
        restoreOriginalOptions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            ),
          ),
        ),
      }),
    )
    .output(ResetActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        execution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description('Execution info of the workflow which scheduled this activity'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Only the activity with this ID will be unpaused.')),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('Unpause all running activities with of this type.')),
        ),
        unpauseAll: v.optional(
          v.pipe(v.boolean(), v.description('Unpause all running activities.')),
        ),
        resetAttempts: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the number of attempts.'),
          ),
        ),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the heartbeat details.'),
          ),
        ),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, the activity will start at a random time within the specified jitter duration.',
            ),
          ),
        ),
      }),
    )
    .output(UnpauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        execution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description('Execution info of the workflow which scheduled this activity'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
        activityOptions: v.optional(
          v.pipe(
            ActivityOptionsSchema,
            v.description(
              'Activity options. Partial updates are accepted and controlled by update_mask',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description('Controls which fields from `activity_options` will be applied'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Only activity with this ID will be updated.')),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('Update all running activities of this type.')),
        ),
        matchAll: v.optional(v.pipe(v.boolean(), v.description('Update all running activities.'))),
        restoreOriginal: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateActivityOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(v.boolean()),
        includeOutcome: v.optional(v.boolean()),
        longPollToken: v.optional(v.string()),
      }),
    )
    .output(DescribeActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for this start request. Typically UUIDv4.'),
          ),
        ),
        activityType: v.optional(
          v.pipe(
            ActivityTypeSchema,
            v.description(
              'The type of the activity, a string that corresponds to a registered activity on a worker.',
            ),
          ),
        ),
        taskQueue: v.optional(
          v.pipe(TaskQueueSchema, v.description('Task queue to schedule this activity on.')),
        ),
        scheduleToCloseTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        scheduleToStartTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        startToCloseTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        heartbeatTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Maximum permitted time between successful worker heartbeats.'),
          ),
        ),
        retryPolicy: v.optional(
          v.pipe(
            RetryPolicySchema,
            v.description(
              'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
            ),
          ),
        ),
        input: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Serialized arguments to the activity. These are passed as arguments to the activity function.',
            ),
          ),
        ),
        idReusePolicy: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
              'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
            ]),
            v.description(
              'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
            ),
          ),
        ),
        idConflictPolicy: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
              'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
              'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
            ]),
            v.description(
              'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
            ),
          ),
        ),
        searchAttributes: v.optional(
          v.pipe(SearchAttributesSchema, v.description('Search attributes for indexing.')),
        ),
        header: v.optional(
          v.pipe(
            HeaderSchema,
            v.description('Header for context propagation and tracing purposes.'),
          ),
        ),
        userMetadata: v.optional(
          v.pipe(
            UserMetadataSchema,
            v.description(
              'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
            ),
          ),
        ),
        priority: v.optional(v.pipe(PrioritySchema, v.description('Priority metadata.'))),
        completionCallbacks: v.optional(
          v.pipe(
            v.array(CallbackSchema),
            v.description(
              "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
            ),
          ),
        ),
        onConflictOptions: v.optional(
          v.pipe(
            OnConflictOptionsSchema,
            v.description(
              'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
            ),
          ),
        ),
        startDelay: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
            ),
          ),
        ),
      }),
    )
    .output(StartActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdCancel: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description('Activity run ID, targets the latest run if run_id is empty.'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client.')),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe cancellation requests.')),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
            ),
          ),
        ),
      }),
    )
    .output(RequestCancelActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdComplete: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        result: v.optional(
          v.pipe(PayloadsSchema, v.description('The serialized result of activity execution')),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdFail: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        failure: v.optional(v.pipe(FailureSchema, v.description('Detailed failure information'))),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        lastHeartbeatDetails: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Additional details to be stored as last activity heartbeat'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Arbitrary data, of which the most recent call is kept, to store for this activity',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcome: t.procedure
    .input(
      v.object({ namespace: v.string(), activityId: v.string(), runId: v.optional(v.string()) }),
    )
    .output(PollActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdPause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to pause the activity.'))),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Used to de-dupe pause requests.'))),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdReset: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            ),
          ),
        ),
        keepPaused: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If activity is paused, it will remain paused after reset'),
          ),
        ),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            ),
          ),
        ),
        restoreOriginalOptions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Serialized additional information to attach to the cancellation'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        deploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description('Worker deployment options that user has set in the worker.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description('Activity run ID, targets the latest run if run_id is empty.'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client.')),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe termination requests.')),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
            ),
          ),
        ),
      }),
    )
    .output(TerminateActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        resetAttempts: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the number of attempts.'),
          ),
        ),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the heartbeat details.'),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to unpause the activity.'))),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, the activity will start at a random time within the specified jitter duration.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
        activityOptions: v.optional(
          v.pipe(
            ActivityOptionsSchema,
            v.description(
              'Activity options. Partial updates are accepted and controlled by update_mask',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description('Controls which fields from `activity_options` will be applied'),
          ),
        ),
        restoreOriginal: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityComplete: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The task token as received in `PollActivityTaskQueueResponse`'),
          ),
        ),
        result: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('The result of successfully executing the activity'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            ),
          ),
        ),
        workerVersion: v.optional(
          v.pipe(
            WorkerVersionStampSchema,
            v.description(
              "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            ),
          ),
        ),
        deployment: v.optional(
          v.pipe(
            DeploymentSchema,
            v.description(
              'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            ),
          ),
        ),
        deploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description('Worker deployment options that user has set in the worker.'),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCompletedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivityCount: t.procedure
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityFail: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The task token as received in `PollActivityTaskQueueResponse`'),
          ),
        ),
        failure: v.optional(v.pipe(FailureSchema, v.description('Detailed failure information'))),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            ),
          ),
        ),
        lastHeartbeatDetails: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Additional details to be stored as last activity heartbeat'),
          ),
        ),
        workerVersion: v.optional(
          v.pipe(
            WorkerVersionStampSchema,
            v.description(
              "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            ),
          ),
        ),
        deployment: v.optional(
          v.pipe(
            DeploymentSchema,
            v.description(
              'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            ),
          ),
        ),
        deploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description('Worker deployment options that user has set in the worker.'),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskFailedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityHeartbeat: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The task token as received in `PollActivityTaskQueueResponse`'),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Arbitrary data, of which the most recent call is kept, to store for this activity',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityResolveAsCanceled: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The task token as received in `PollActivityTaskQueueResponse`'),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Serialized additional information to attach to the cancellation'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
            ),
          ),
        ),
        workerVersion: v.optional(
          v.pipe(
            WorkerVersionStampSchema,
            v.description(
              "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
            ),
          ),
        ),
        deployment: v.optional(
          v.pipe(
            DeploymentSchema,
            v.description(
              'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
            ),
          ),
        ),
        deploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description('Worker deployment options that user has set in the worker.'),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCanceledResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceArchivedWorkflows: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListArchivedWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperations: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
      }),
    )
    .output(ListBatchOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(v.object({ namespace: v.string(), jobId: v.string() }))
    .output(DescribeBatchOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        jobId: v.string(),
        visibilityQuery: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('Reason to perform the batch operation')),
        ),
        executions: v.optional(
          v.pipe(
            v.array(WorkflowExecutionSchema),
            v.description(
              'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
            ),
          ),
        ),
        maxOperationsPerSecond: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
            ),
          ),
        ),
        terminationOperation: v.optional(BatchOperationTerminationSchema),
        signalOperation: v.optional(BatchOperationSignalSchema),
        cancellationOperation: v.optional(BatchOperationCancellationSchema),
        deletionOperation: v.optional(BatchOperationDeletionSchema),
        resetOperation: v.optional(BatchOperationResetSchema),
        updateWorkflowOptionsOperation: v.optional(
          BatchOperationUpdateWorkflowExecutionOptionsSchema,
        ),
        unpauseActivitiesOperation: v.optional(BatchOperationUnpauseActivitiesSchema),
        resetActivitiesOperation: v.optional(BatchOperationResetActivitiesSchema),
        updateActivityOptionsOperation: v.optional(BatchOperationUpdateActivityOptionsSchema),
      }),
    )
    .output(StartBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        jobId: v.string(),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to stop a batch operation'))),
        identity: v.optional(v.pipe(v.string(), v.description('Identity of the operator'))),
      }),
    )
    .output(StopBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        deployment: v.optional(DeploymentSchema),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
        updateMetadata: v.optional(
          v.pipe(
            UpdateDeploymentMetadataSchema,
            v.description(
              'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
            ),
          ),
        ),
      }),
    )
    .output(SetCurrentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: t.procedure
    .input(v.object({ namespace: v.string(), seriesName: v.string() }))
    .output(GetCurrentDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeployments: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        seriesName: v.optional(v.string()),
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
        'deployment.seriesName': v.optional(v.string()),
        'deployment.buildId': v.optional(v.string()),
      }),
    )
    .output(DescribeDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment.series_name': v.string(),
          'deployment.build_id': v.string(),
          'deployment.seriesName': v.optional(v.string()),
          'deployment.buildId': v.optional(v.string()),
        }),
      )
      .output(GetDeploymentReachabilityResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceNexusOperationCount: t.procedure
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperations: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(v.boolean()),
        includeOutcome: v.optional(v.boolean()),
        longPollToken: v.optional(v.string()),
      }),
    )
    .output(DescribeNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
            ),
          ),
        ),
        endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description("Endpoint name, resolved to a URL via the cluster's endpoint registry."),
          ),
        ),
        service: v.optional(v.pipe(v.string(), v.description('Service name.'))),
        operation: v.optional(v.pipe(v.string(), v.description('Operation name.'))),
        scheduleToCloseTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        scheduleToStartTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        startToCloseTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
            ),
          ),
        ),
        input: v.optional(
          v.pipe(
            PayloadSchema,
            v.description('Serialized input to the operation. Passed as the request payload.'),
          ),
        ),
        idReusePolicy: v.optional(
          v.pipe(
            v.picklist([
              'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
              'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
            ]),
            v.description(
              'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
            ),
          ),
        ),
        idConflictPolicy: v.optional(
          v.pipe(
            v.picklist([
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
              'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
            ]),
            v.description(
              'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
            ),
          ),
        ),
        searchAttributes: v.optional(
          v.pipe(SearchAttributesSchema, v.description('Search attributes for indexing.')),
        ),
        nexusHeader: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
            ),
          ),
        ),
        userMetadata: v.optional(
          v.pipe(
            UserMetadataSchema,
            v.description(
              'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
            ),
          ),
        ),
      }),
    )
    .output(StartNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Operation run ID, targets the latest run if empty.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe cancellation requests.')),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
            ),
          ),
        ),
      }),
    )
    .output(RequestCancelNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(v.string()),
        waitStage: v.optional(
          v.picklist([
            'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
            'NEXUS_OPERATION_WAIT_STAGE_STARTED',
            'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
          ]),
        ),
      }),
    )
    .output(PollNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Operation run ID, targets the latest run if empty.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe termination requests.')),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Reason for requesting the termination, recorded in the operation's result failure outcome.",
            ),
          ),
        ),
      }),
    )
    .output(TerminateNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceScheduleCount: t.procedure
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedules: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        maximumPageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(v.object({ namespace: v.string(), scheduleId: v.string() }))
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        scheduleId: v.string(),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule spec, policies, action, and initial state.'),
          ),
        ),
        initialPatch: v.optional(
          v.pipe(
            SchedulePatchSchema,
            v.description('Optional initial patch (e.g. to run the action once immediately).'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this create request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
        memo: v.optional(
          v.pipe(
            MemoSchema,
            v.description('Memo and search attributes to attach to the schedule itself.'),
          ),
        ),
        searchAttributes: v.optional(SearchAttributesSchema),
      }),
    )
    .output(CreateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      v.object({ namespace: v.string(), scheduleId: v.string(), identity: v.optional(v.string()) }),
    )
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        scheduleId: v.string(),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ListScheduleMatchingTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        scheduleId: v.string(),
        patch: v.optional(SchedulePatchSchema),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this update request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
      }),
    )
    .output(PatchScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        scheduleId: v.string(),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description(
              'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
            ),
          ),
        ),
        conflictToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this update request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
        searchAttributes: v.optional(
          v.pipe(
            SearchAttributesSchema,
            v.description(
              'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
            ),
          ),
        ),
        memo: v.optional(
          v.pipe(
            MemoSchema,
            v.description(
              'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSearchAttributes: t.procedure
    .input(v.object({ namespace: v.string() }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskQueue: v.string(),
        identity: v.optional(v.string()),
        taskQueueType: v.optional(
          v.picklist([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
        updateQueueRateLimit: v.optional(
          v.pipe(
            UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
            v.description(
              'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
            ),
          ),
        ),
        updateFairnessKeyRateLimitDefault: v.optional(
          v.pipe(
            UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
            v.description(
              'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
            ),
          ),
        ),
        setFairnessWeightOverrides: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
            ),
          ),
        ),
        unsetFairnessWeightOverrides: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateTaskQueueConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taskQueue: v.string(),
        maxSets: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(GetWorkerBuildIdCompatibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: t.procedure
    .input(v.object({ namespace: v.string(), taskQueue: v.string() }))
    .output(GetWorkerVersioningRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'task_queue.name': v.string(),
        'taskQueue.name': v.optional(v.string()),
        'taskQueue.kind': v.optional(
          v.picklist([
            'TASK_QUEUE_KIND_UNSPECIFIED',
            'TASK_QUEUE_KIND_NORMAL',
            'TASK_QUEUE_KIND_STICKY',
            'TASK_QUEUE_KIND_WORKER_COMMANDS',
          ]),
        ),
        'taskQueue.normalName': v.optional(v.string()),
        taskQueueType: v.optional(
          v.picklist([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
        reportStats: v.optional(v.boolean()),
        reportConfig: v.optional(v.boolean()),
        includeTaskQueueStatus: v.optional(v.boolean()),
        apiMode: v.optional(
          v.picklist(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED']),
        ),
        'versions.buildIds': v.optional(v.array(v.string())),
        'versions.unversioned': v.optional(v.boolean()),
        'versions.allActive': v.optional(v.boolean()),
        taskQueueTypes: v.optional(
          v.array(
            v.picklist([
              'TASK_QUEUE_TYPE_UNSPECIFIED',
              'TASK_QUEUE_TYPE_WORKFLOW',
              'TASK_QUEUE_TYPE_ACTIVITY',
              'TASK_QUEUE_TYPE_NEXUS',
            ]),
          ),
        ),
        reportPollers: v.optional(v.boolean()),
        reportTaskReachability: v.optional(v.boolean()),
      }),
    )
    .output(DescribeTaskQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceUpdate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        updateInfo: v.optional(UpdateNamespaceInfoSchema),
        config: v.optional(NamespaceConfigSchema),
        replicationConfig: v.optional(NamespaceReplicationConfigSchema),
        securityToken: v.optional(v.string()),
        deleteBadBinary: v.optional(v.string()),
        promoteNamespace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        deploymentVersion: v.optional(
          v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
        ),
        computeConfig: v.optional(
          v.pipe(
            ComputeConfigSchema,
            v.description(
              'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
            ),
          ),
        ),
      }),
    )
    .output(CreateWorkerDeploymentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          reportTaskQueueStats: v.optional(v.boolean()),
        }),
      )
      .output(DescribeWorkerDeploymentVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          skipDrainage: v.optional(v.boolean()),
          identity: v.optional(v.string()),
        }),
      )
      .output(DeleteWorkerDeploymentVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          deploymentVersion: v.optional(
            v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
          ),
          computeConfigScalingGroups: v.optional(
            v.pipe(
              v.record(v.string(), ComputeConfigScalingGroupUpdateSchema),
              v.description(
                'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
              ),
            ),
          ),
          removeComputeConfigScalingGroups: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
              ),
            ),
          ),
          identity: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional. The identity of the client who initiated this request.'),
            ),
          ),
          requestId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
              ),
            ),
          ),
        }),
      )
      .output(UpdateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(
            v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
          ),
          deploymentVersion: v.optional(
            v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
          ),
          upsertEntries: v.optional(v.record(v.string(), PayloadSchema)),
          removeEntries: v.optional(
            v.pipe(v.array(v.string()), v.description('List of keys to remove from the metadata.')),
          ),
          identity: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional. The identity of the client who initiated this request.'),
            ),
          ),
        }),
      )
      .output(UpdateWorkerDeploymentVersionMetadataResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          deploymentVersion: v.optional(
            v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
          ),
          computeConfigScalingGroups: v.optional(
            v.pipe(
              v.record(v.string(), ComputeConfigScalingGroupUpdateSchema),
              v.description(
                'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
              ),
            ),
          ),
          removeComputeConfigScalingGroups: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
              ),
            ),
          ),
          identity: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional. The identity of the client who initiated this request.'),
            ),
          ),
        }),
      )
      .output(ValidateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceWorkerDeployments: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkerDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(v.object({ namespace: v.string(), deploymentName: v.string() }))
    .output(DescribeWorkerDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this create request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
      }),
    )
    .output(CreateWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        identity: v.optional(v.string()),
      }),
    )
    .output(DeleteWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated. Use `build_id`.'))),
        buildId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
            ),
          ),
        ),
        conflictToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
        ignoreMissingTaskQueues: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
            ),
          ),
        ),
        allowNoPollers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
            ),
          ),
        ),
      }),
    )
    .output(SetWorkerDeploymentCurrentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        managerIdentity: v.optional(
          v.pipe(
            v.string(),
            v.description('Arbitrary value for `manager_identity`.\n Empty will unset the field.'),
          ),
        ),
        self: v.optional(
          v.pipe(v.boolean(), v.description('True will set `manager_identity` to `identity`.')),
        ),
        conflictToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The identity of the client who initiated this request.'),
          ),
        ),
      }),
    )
    .output(SetWorkerDeploymentManagerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated. Use `build_id`.'))),
        buildId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
            ),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Ramp percentage to set. Valid range: [0,100].'),
          ),
        ),
        conflictToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
        ignoreMissingTaskQueues: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
            ),
          ),
        ),
        allowNoPollers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
            ),
          ),
        ),
      }),
    )
    .output(SetWorkerDeploymentRampingVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerTaskReachability: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        buildIds: v.optional(v.array(v.string())),
        taskQueues: v.optional(v.array(v.string())),
        reachability: v.optional(
          v.picklist([
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ]),
        ),
      }),
    )
    .output(GetWorkerTaskReachabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkers: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        includeSystemWorkers: v.optional(v.boolean()),
      }),
    )
    .output(ListWorkersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey: t.procedure
    .input(v.object({ namespace: v.string(), workerInstanceKey: v.string() }))
    .output(DescribeWorkerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersFetchConfig: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for sending worker command, can be used for audit purpose.'),
          ),
        ),
        selector: v.optional(
          v.pipe(
            WorkerSelectorSchema,
            v.description(
              'Defines which workers should receive this command.\n only single worker is supported at this time.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource ID for routing. Contains the worker grouping key.'),
          ),
        ),
      }),
    )
    .output(FetchWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersHeartbeat: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        workerHeartbeat: v.optional(v.array(WorkerHeartbeatSchema)),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource ID for routing. Contains the worker grouping key.'),
          ),
        ),
      }),
    )
    .output(RecordWorkerHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersUpdateConfig: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for sending worker command, can be used for audit purpose.'),
          ),
        ),
        workerConfig: v.optional(
          v.pipe(
            WorkerConfigSchema,
            v.description(
              'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description('Controls which fields from `worker_config` will be applied'),
          ),
        ),
        selector: v.optional(
          v.pipe(
            WorkerSelectorSchema,
            v.description('Defines which workers should receive this command.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource ID for routing. Contains the worker grouping key.'),
          ),
        ),
      }),
    )
    .output(UpdateWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowCount: t.procedure
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(v.object({ namespace: v.string(), nextPageToken: v.optional(v.string()) }))
    .output(ListWorkflowRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        spec: v.optional(v.pipe(WorkflowRuleSpecSchema, v.description('The rule specification .'))),
        forceScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe requests. Typically should be UUID.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identity of the actor who created the rule. Will be stored with the rule.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Rule description.Will be stored with the rule.')),
        ),
      }),
    )
    .output(CreateWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
    .output(DescribeWorkflowRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
    .output(DeleteWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflows: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
      }),
    )
    .output(DescribeWorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
        waitNewEvent: v.optional(v.boolean()),
        historyEventFilterType: v.optional(
          v.picklist([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ]),
        ),
        skipArchival: v.optional(v.boolean()),
      }),
    )
    .output(GetWorkflowExecutionHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        nextPageToken: v.optional(v.string()),
      }),
    )
    .output(GetWorkflowExecutionHistoryReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'query.query_type': v.string(),
        execution: v.optional(WorkflowExecutionSchema),
        query: v.optional(WorkflowQuerySchema),
        queryRejectCondition: v.optional(
          v.pipe(
            v.picklist([
              'QUERY_REJECT_CONDITION_UNSPECIFIED',
              'QUERY_REJECT_CONDITION_NONE',
              'QUERY_REJECT_CONDITION_NOT_OPEN',
              'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
            ]),
            v.description(
              'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
            ),
          ),
        ),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        execution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description('Execution info of the workflow which scheduled this activity'),
          ),
        ),
        id: v.optional(v.string()),
        spec: v.optional(
          v.pipe(
            WorkflowRuleSpecSchema,
            v.description('Note: Rule ID and expiration date are not used in the trigger request.'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
      }),
    )
    .output(TriggerWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        workflowType: v.optional(WorkflowTypeSchema),
        taskQueue: v.optional(TaskQueueSchema),
        input: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
            ),
          ),
        ),
        workflowExecutionTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Total workflow execution timeout including retries and continue as new.',
            ),
          ),
        ),
        workflowRunTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Timeout of a single workflow run.'),
          ),
        ),
        workflowTaskTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Timeout of a single workflow task.'),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for this start request. Typically UUIDv4.'),
          ),
        ),
        workflowIdReusePolicy: v.optional(
          v.pipe(
            v.picklist([
              'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
            ]),
            v.description(
              'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
            ),
          ),
        ),
        workflowIdConflictPolicy: v.optional(
          v.pipe(
            v.picklist([
              'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
              'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
              'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
            ]),
            v.description(
              'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
            ),
          ),
        ),
        retryPolicy: v.optional(
          v.pipe(
            RetryPolicySchema,
            v.description(
              'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
            ),
          ),
        ),
        cronSchedule: v.optional(
          v.pipe(
            v.string(),
            v.description('See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/'),
          ),
        ),
        memo: v.optional(MemoSchema),
        searchAttributes: v.optional(SearchAttributesSchema),
        header: v.optional(HeaderSchema),
        requestEagerExecution: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
            ),
          ),
        ),
        continuedFailure: v.optional(
          v.pipe(
            FailureSchema,
            v.description(
              'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
            ),
          ),
        ),
        lastCompletionResult: v.optional(PayloadsSchema),
        workflowStartDelay: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
            ),
          ),
        ),
        completionCallbacks: v.optional(
          v.pipe(
            v.array(CallbackSchema),
            v.description(
              "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
            ),
          ),
        ),
        userMetadata: v.optional(
          v.pipe(
            UserMetadataSchema,
            v.description(
              'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(v.array(LinkSchema), v.description('Links to be associated with the workflow.')),
        ),
        versioningOverride: v.optional(
          v.pipe(
            VersioningOverrideSchema,
            v.description(
              'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
            ),
          ),
        ),
        onConflictOptions: v.optional(
          v.pipe(
            OnConflictOptionsSchema,
            v.description(
              "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
            ),
          ),
        ),
        priority: v.optional(v.pipe(PrioritySchema, v.description('Priority metadata'))),
        eagerWorkerDeploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description(
              'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
            ),
          ),
        ),
        timeSkippingConfig: v.optional(
          v.pipe(
            TimeSkippingConfigSchema,
            v.description('Time-skipping configuration. If not set, time skipping is disabled.'),
          ),
        ),
      }),
    )
    .output(StartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        result: v.optional(
          v.pipe(PayloadsSchema, v.description('The serialized result of activity execution')),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        failure: v.optional(v.pipe(FailureSchema, v.description('Detailed failure information'))),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        lastHeartbeatDetails: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Additional details to be stored as last activity heartbeat'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Arbitrary data, of which the most recent call is kept, to store for this activity',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to pause the activity.'))),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Used to de-dupe pause requests.'))),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
            ),
          ),
        ),
        keepPaused: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If activity is paused, it will remain paused after reset'),
          ),
        ),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
            ),
          ),
        ),
        restoreOriginalOptions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
            ),
          ),
        ),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Serialized additional information to attach to the cancellation'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        deploymentOptions: v.optional(
          v.pipe(
            WorkerDeploymentOptionsSchema,
            v.description('Worker deployment options that user has set in the worker.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        resetAttempts: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the number of attempts.'),
          ),
        ),
        resetHeartbeat: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Providing this flag will also reset the heartbeat details.'),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to unpause the activity.'))),
        jitter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'If set, the activity will start at a random time within the specified jitter duration.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        activityId: v.string(),
        runId: v.optional(
          v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request'),
          ),
        ),
        activityOptions: v.optional(
          v.pipe(
            ActivityOptionsSchema,
            v.description(
              'Activity options. Partial updates are accepted and controlled by update_mask',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description('Controls which fields from `activity_options` will be applied'),
          ),
        ),
        restoreOriginal: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('Reason to pause the workflow execution.')),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
      }),
    )
    .output(PauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        signalName: v.string(),
        workflowType: v.optional(WorkflowTypeSchema),
        taskQueue: v.optional(
          v.pipe(
            TaskQueueSchema,
            v.description('The task queue to start this workflow on, if it will be started'),
          ),
        ),
        input: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description(
              'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
            ),
          ),
        ),
        workflowExecutionTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Total workflow execution timeout including retries and continue as new'),
          ),
        ),
        workflowRunTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Timeout of a single workflow run'),
          ),
        ),
        workflowTaskTimeout: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description('Timeout of a single workflow task'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe signal w/ start requests')),
        ),
        workflowIdReusePolicy: v.optional(
          v.pipe(
            v.picklist([
              'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
              'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
              'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
            ]),
            v.description(
              'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
            ),
          ),
        ),
        workflowIdConflictPolicy: v.optional(
          v.pipe(
            v.picklist([
              'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
              'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
              'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
              'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
            ]),
            v.description(
              'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
            ),
          ),
        ),
        signalInput: v.optional(
          v.pipe(PayloadsSchema, v.description('Serialized value(s) to provide with the signal')),
        ),
        control: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        retryPolicy: v.optional(
          v.pipe(RetryPolicySchema, v.description('Retry policy for the workflow')),
        ),
        cronSchedule: v.optional(
          v.pipe(
            v.string(),
            v.description('See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/'),
          ),
        ),
        memo: v.optional(MemoSchema),
        searchAttributes: v.optional(SearchAttributesSchema),
        header: v.optional(HeaderSchema),
        workflowStartDelay: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
            v.description(
              'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
            ),
          ),
        ),
        userMetadata: v.optional(
          v.pipe(
            UserMetadataSchema,
            v.description(
              'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
            ),
          ),
        ),
        versioningOverride: v.optional(
          v.pipe(
            VersioningOverrideSchema,
            v.description(
              'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
            ),
          ),
        ),
        priority: v.optional(v.pipe(PrioritySchema, v.description('Priority metadata'))),
        timeSkippingConfig: v.optional(
          v.pipe(
            TimeSkippingConfigSchema,
            v.description('Time-skipping configuration. If not set, time skipping is disabled.'),
          ),
        ),
      }),
    )
    .output(SignalWithStartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        workflowId: v.string(),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity of the client who initiated this request.'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('Reason to unpause the workflow execution.')),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
            ),
          ),
        ),
      }),
    )
    .output(UnpauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        workflowExecution: v.optional(WorkflowExecutionSchema),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Used to de-dupe cancellation requests')),
        ),
        firstExecutionRunId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('Reason for requesting the cancellation')),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description('Links to be associated with the WorkflowExecutionCanceled event.'),
          ),
        ),
      }),
    )
    .output(RequestCancelWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        workflowExecution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description(
              'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
            ),
          ),
        ),
        reason: v.optional(v.string()),
        workflowTaskFinishEventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
            ),
          ),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Used to de-dupe reset requests'))),
        resetReapplyType: v.optional(
          v.pipe(
            v.picklist([
              'RESET_REAPPLY_TYPE_UNSPECIFIED',
              'RESET_REAPPLY_TYPE_SIGNAL',
              'RESET_REAPPLY_TYPE_NONE',
              'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
            ]),
            v.description('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
          ),
        ),
        resetReapplyExcludeTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
                'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
                'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
                'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
                'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
              ]),
            ),
            v.description('Event types not to be reapplied'),
          ),
        ),
        postResetOperations: v.optional(
          v.pipe(
            v.array(PostResetOperationSchema),
            v.description(
              'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
      }),
    )
    .output(ResetWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        signalName: v.string(),
        workflowExecution: v.optional(WorkflowExecutionSchema),
        input: v.optional(
          v.pipe(PayloadsSchema, v.description('Serialized value(s) to provide with the signal')),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Used to de-dupe sent signals'))),
        control: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        header: v.optional(
          v.pipe(
            HeaderSchema,
            v.description(
              'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description('Links to be associated with the WorkflowExecutionSignaled event.'),
          ),
        ),
      }),
    )
    .output(SignalWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        workflowExecution: v.optional(WorkflowExecutionSchema),
        reason: v.optional(v.string()),
        details: v.optional(
          v.pipe(
            PayloadsSchema,
            v.description('Serialized additional information to attach to the termination event'),
          ),
        ),
        identity: v.optional(
          v.pipe(v.string(), v.description('The identity of the worker/client')),
        ),
        firstExecutionRunId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description('Links to be associated with the WorkflowExecutionTerminated event.'),
          ),
        ),
      }),
    )
    .output(TerminateWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        workflowExecution: v.optional(
          v.pipe(
            WorkflowExecutionSchema,
            v.description(
              'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
            ),
          ),
        ),
        workflowExecutionOptions: v.optional(
          v.pipe(
            WorkflowExecutionOptionsSchema,
            v.description(
              'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
            ),
          ),
        ),
        identity: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The identity of the client who initiated this request.'),
          ),
        ),
      }),
    )
    .output(UpdateWorkflowExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName:
    t.procedure
      .input(
        v.object({
          namespace: v.string(),
          'workflow_execution.workflow_id': v.string(),
          'request.input.name': v.string(),
          workflowExecution: v.optional(
            v.pipe(
              WorkflowExecutionSchema,
              v.description(
                'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
              ),
            ),
          ),
          firstExecutionRunId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
              ),
            ),
          ),
          waitPolicy: v.optional(
            v.pipe(
              WaitPolicySchema,
              v.description(
                "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
              ),
            ),
          ),
          request: v.optional(
            v.pipe(
              RequestSchema,
              v.description(
                'The request information that will be delivered all the way down to the\n Workflow Execution.',
              ),
            ),
          ),
        }),
      )
      .output(UpdateWorkflowExecutionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NexusEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(ListNexusEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpoints: t.procedure
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NexusEndpointsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NexusEndpointsId: t.procedure
    .input(v.object({ id: v.string(), version: v.optional(v.string()) }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpointsIdUpdate: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('Data version for this endpoint. Must match current version.'),
          ),
        ),
        spec: v.optional(EndpointSpecSchema),
      }),
    )
    .output(UpdateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemInfo: t.procedure.output(GetSystemInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
