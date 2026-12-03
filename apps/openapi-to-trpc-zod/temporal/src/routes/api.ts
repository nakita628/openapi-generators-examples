import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        'namespaceFilter.includeDeleted': z.boolean().exactOptional(),
      }),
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
      z.object({
        namespace: z.string(),
        id: z.string().exactOptional(),
        weakConsistency: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivities: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedPause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        execution: WorkflowExecutionSchema.meta({
          description: 'Execution info of the workflow which scheduled this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Only the activity with this ID will be paused.' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
          })
          .exactOptional(),
        reason: z.string().meta({ description: 'Reason to pause the activity.' }).exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe pause requests.' })
          .exactOptional(),
      }),
    )
    .output(PauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedReset: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        execution: WorkflowExecutionSchema.meta({
          description: 'Execution info of the workflow which scheduled this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Only activity with this ID will be reset.' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Reset all running activities with of this type.' })
          .exactOptional(),
        matchAll: z
          .boolean()
          .meta({ description: 'Reset all running activities.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({
            description:
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
          })
          .exactOptional(),
        keepPaused: z
          .boolean()
          .meta({ description: 'If activity is paused, it will remain paused after reset' })
          .exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          })
          .exactOptional(),
        restoreOriginalOptions: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
          })
          .exactOptional(),
      }),
    )
    .output(ResetActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        execution: WorkflowExecutionSchema.meta({
          description: 'Execution info of the workflow which scheduled this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Only the activity with this ID will be unpaused.' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Unpause all running activities with of this type.' })
          .exactOptional(),
        unpauseAll: z
          .boolean()
          .meta({ description: 'Unpause all running activities.' })
          .exactOptional(),
        resetAttempts: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the number of attempts.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the heartbeat details.' })
          .exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, the activity will start at a random time within the specified jitter duration.',
          })
          .exactOptional(),
      }),
    )
    .output(UnpauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        execution: WorkflowExecutionSchema.meta({
          description: 'Execution info of the workflow which scheduled this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
        activityOptions: ActivityOptionsSchema.meta({
          description:
            'Activity options. Partial updates are accepted and controlled by update_mask',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Controls which fields from `activity_options` will be applied' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Only activity with this ID will be updated.' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Update all running activities of this type.' })
          .exactOptional(),
        matchAll: z
          .boolean()
          .meta({ description: 'Update all running activities.' })
          .exactOptional(),
        restoreOriginal: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateActivityOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.boolean().exactOptional(),
        includeOutcome: z.boolean().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'A unique identifier for this start request. Typically UUIDv4.' })
          .exactOptional(),
        activityType: ActivityTypeSchema.meta({
          description:
            'The type of the activity, a string that corresponds to a registered activity on a worker.',
        }).exactOptional(),
        taskQueue: TaskQueueSchema.meta({
          description: 'Task queue to schedule this activity on.',
        }).exactOptional(),
        scheduleToCloseTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        scheduleToStartTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        startToCloseTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        heartbeatTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({ description: 'Maximum permitted time between successful worker heartbeats.' })
          .exactOptional(),
        retryPolicy: RetryPolicySchema.meta({
          description:
            'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
        }).exactOptional(),
        input: PayloadsSchema.meta({
          description:
            'Serialized arguments to the activity. These are passed as arguments to the activity function.',
        }).exactOptional(),
        idReusePolicy: z
          .enum([
            'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
            'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
            'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
            'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
          ])
          .meta({
            description:
              'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
          })
          .exactOptional(),
        idConflictPolicy: z
          .enum([
            'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
            'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
            'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
          ])
          .meta({
            description:
              'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
          })
          .exactOptional(),
        searchAttributes: SearchAttributesSchema.meta({
          description: 'Search attributes for indexing.',
        }).exactOptional(),
        header: HeaderSchema.meta({
          description: 'Header for context propagation and tracing purposes.',
        }).exactOptional(),
        userMetadata: UserMetadataSchema.meta({
          description:
            'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
        }).exactOptional(),
        priority: PrioritySchema.meta({ description: 'Priority metadata.' }).exactOptional(),
        completionCallbacks: z
          .array(CallbackSchema)
          .meta({
            description:
              "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
          })
          .exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({
            description:
              'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
          })
          .exactOptional(),
        onConflictOptions: OnConflictOptionsSchema.meta({
          description:
            'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
        }).exactOptional(),
        startDelay: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
          })
          .exactOptional(),
      }),
    )
    .output(StartActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdCancel: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Activity run ID, targets the latest run if run_id is empty.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe cancellation requests.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
          })
          .exactOptional(),
      }),
    )
    .output(RequestCancelActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdComplete: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        result: PayloadsSchema.meta({
          description: 'The serialized result of activity execution',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdFail: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        failure: FailureSchema.meta({
          description: 'Detailed failure information',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        lastHeartbeatDetails: PayloadsSchema.meta({
          description: 'Additional details to be stored as last activity heartbeat',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description:
            'Arbitrary data, of which the most recent call is kept, to store for this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcome: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
      }),
    )
    .output(PollActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdPause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z.string().meta({ description: 'Reason to pause the activity.' }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe pause requests.' })
          .exactOptional(),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdReset: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({
            description:
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
          })
          .exactOptional(),
        keepPaused: z
          .boolean()
          .meta({ description: 'If activity is paused, it will remain paused after reset' })
          .exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          })
          .exactOptional(),
        restoreOriginalOptions: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description: 'Serialized additional information to attach to the cancellation',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        deploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description: 'Worker deployment options that user has set in the worker.',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Activity run ID, targets the latest run if run_id is empty.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe termination requests.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
          })
          .exactOptional(),
      }),
    )
    .output(TerminateActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        resetAttempts: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the number of attempts.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the heartbeat details.' })
          .exactOptional(),
        reason: z.string().meta({ description: 'Reason to unpause the activity.' }).exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, the activity will start at a random time within the specified jitter duration.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        workflowId: z
          .string()
          .meta({
            description:
              'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
          })
          .exactOptional(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
        activityOptions: ActivityOptionsSchema.meta({
          description:
            'Activity options. Partial updates are accepted and controlled by update_mask',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Controls which fields from `activity_options` will be applied' })
          .exactOptional(),
        restoreOriginal: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityComplete: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskToken: z
          .string()
          .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
          .exactOptional(),
        result: PayloadsSchema.meta({
          description: 'The result of successfully executing the activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
          })
          .exactOptional(),
        workerVersion: WorkerVersionStampSchema.meta({
          description:
            "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        }).exactOptional(),
        deployment: DeploymentSchema.meta({
          description:
            'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        }).exactOptional(),
        deploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description: 'Worker deployment options that user has set in the worker.',
        }).exactOptional(),
      }),
    )
    .output(RespondActivityTaskCompletedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivityCount: t.procedure
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityFail: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskToken: z
          .string()
          .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
          .exactOptional(),
        failure: FailureSchema.meta({
          description: 'Detailed failure information',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
          })
          .exactOptional(),
        lastHeartbeatDetails: PayloadsSchema.meta({
          description: 'Additional details to be stored as last activity heartbeat',
        }).exactOptional(),
        workerVersion: WorkerVersionStampSchema.meta({
          description:
            "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        }).exactOptional(),
        deployment: DeploymentSchema.meta({
          description:
            'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        }).exactOptional(),
        deploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description: 'Worker deployment options that user has set in the worker.',
        }).exactOptional(),
      }),
    )
    .output(RespondActivityTaskFailedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityHeartbeat: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskToken: z
          .string()
          .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description:
            'Arbitrary data, of which the most recent call is kept, to store for this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RecordActivityTaskHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityResolveAsCanceled: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskToken: z
          .string()
          .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description: 'Serialized additional information to attach to the cancellation',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
          })
          .exactOptional(),
        workerVersion: WorkerVersionStampSchema.meta({
          description:
            "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        }).exactOptional(),
        deployment: DeploymentSchema.meta({
          description:
            'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        }).exactOptional(),
        deploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description: 'Worker deployment options that user has set in the worker.',
        }).exactOptional(),
      }),
    )
    .output(RespondActivityTaskCanceledResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceArchivedWorkflows: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListArchivedWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperations: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBatchOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(z.object({ namespace: z.string(), jobId: z.string() }))
    .output(DescribeBatchOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        jobId: z.string(),
        visibilityQuery: z
          .string()
          .meta({
            description:
              'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Reason to perform the batch operation' })
          .exactOptional(),
        executions: z
          .array(WorkflowExecutionSchema)
          .meta({
            description:
              'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
          })
          .exactOptional(),
        maxOperationsPerSecond: z
          .float32()
          .meta({
            description:
              "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
          })
          .exactOptional(),
        terminationOperation: BatchOperationTerminationSchema.exactOptional(),
        signalOperation: BatchOperationSignalSchema.exactOptional(),
        cancellationOperation: BatchOperationCancellationSchema.exactOptional(),
        deletionOperation: BatchOperationDeletionSchema.exactOptional(),
        resetOperation: BatchOperationResetSchema.exactOptional(),
        updateWorkflowOptionsOperation:
          BatchOperationUpdateWorkflowExecutionOptionsSchema.exactOptional(),
        unpauseActivitiesOperation: BatchOperationUnpauseActivitiesSchema.exactOptional(),
        resetActivitiesOperation: BatchOperationResetActivitiesSchema.exactOptional(),
        updateActivityOptionsOperation: BatchOperationUpdateActivityOptionsSchema.exactOptional(),
      }),
    )
    .output(StartBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        jobId: z.string(),
        reason: z
          .string()
          .meta({ description: 'Reason to stop a batch operation' })
          .exactOptional(),
        identity: z.string().meta({ description: 'Identity of the operator' }).exactOptional(),
      }),
    )
    .output(StopBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        deployment: DeploymentSchema.exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
        updateMetadata: UpdateDeploymentMetadataSchema.meta({
          description:
            'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
        }).exactOptional(),
      }),
    )
    .output(SetCurrentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: t.procedure
    .input(z.object({ namespace: z.string(), seriesName: z.string() }))
    .output(GetCurrentDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeployments: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        seriesName: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    )
    .output(DescribeDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment.series_name': z.string(),
          'deployment.build_id': z.string(),
          'deployment.seriesName': z.string().exactOptional(),
          'deployment.buildId': z.string().exactOptional(),
        }),
      )
      .output(GetDeploymentReachabilityResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceNexusOperationCount: t.procedure
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperations: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.boolean().exactOptional(),
        includeOutcome: z.boolean().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
          })
          .exactOptional(),
        endpoint: z
          .string()
          .meta({
            description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
          })
          .exactOptional(),
        service: z.string().meta({ description: 'Service name.' }).exactOptional(),
        operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
        scheduleToCloseTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        scheduleToStartTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        startToCloseTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          })
          .exactOptional(),
        input: PayloadSchema.meta({
          description: 'Serialized input to the operation. Passed as the request payload.',
        }).exactOptional(),
        idReusePolicy: z
          .enum([
            'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
            'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
            'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
            'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
          ])
          .meta({
            description:
              'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
          })
          .exactOptional(),
        idConflictPolicy: z
          .enum([
            'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
            'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
            'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
          ])
          .meta({
            description:
              'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
          })
          .exactOptional(),
        searchAttributes: SearchAttributesSchema.meta({
          description: 'Search attributes for indexing.',
        }).exactOptional(),
        nexusHeader: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
          })
          .exactOptional(),
        userMetadata: UserMetadataSchema.meta({
          description:
            'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
        }).exactOptional(),
      }),
    )
    .output(StartNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Operation run ID, targets the latest run if empty.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe cancellation requests.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
          })
          .exactOptional(),
      }),
    )
    .output(RequestCancelNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z.string().exactOptional(),
        waitStage: z
          .enum([
            'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
            'NEXUS_OPERATION_WAIT_STAGE_STARTED',
            'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
          ])
          .exactOptional(),
      }),
    )
    .output(PollNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Operation run ID, targets the latest run if empty.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe termination requests.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              "Reason for requesting the termination, recorded in the operation's result failure outcome.",
          })
          .exactOptional(),
      }),
    )
    .output(TerminateNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceScheduleCount: t.procedure
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedules: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        maximumPageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(z.object({ namespace: z.string(), scheduleId: z.string() }))
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule spec, policies, action, and initial state.',
        }).exactOptional(),
        initialPatch: SchedulePatchSchema.meta({
          description: 'Optional initial patch (e.g. to run the action once immediately).',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this create request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
        memo: MemoSchema.meta({
          description: 'Memo and search attributes to attach to the schedule itself.',
        }).exactOptional(),
        searchAttributes: SearchAttributesSchema.exactOptional(),
      }),
    )
    .output(CreateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListScheduleMatchingTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        patch: SchedulePatchSchema.exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this update request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
      }),
    )
    .output(PatchScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        schedule: ScheduleSchema.meta({
          description:
            'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
        }).exactOptional(),
        conflictToken: z
          .string()
          .meta({
            description:
              'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this update request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
        searchAttributes: SearchAttributesSchema.meta({
          description:
            'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
        }).exactOptional(),
        memo: MemoSchema.meta({
          description:
            'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
        }).exactOptional(),
      }),
    )
    .output(UpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSearchAttributes: t.procedure
    .input(z.object({ namespace: z.string() }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskQueue: z.string(),
        identity: z.string().exactOptional(),
        taskQueueType: z
          .enum([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ])
          .exactOptional(),
        updateQueueRateLimit: UpdateTaskQueueConfigRequestRateLimitUpdateSchema.meta({
          description:
            'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
        }).exactOptional(),
        updateFairnessKeyRateLimitDefault: UpdateTaskQueueConfigRequestRateLimitUpdateSchema.meta({
          description:
            'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
        }).exactOptional(),
        setFairnessWeightOverrides: z
          .record(z.string(), z.float32())
          .meta({
            description:
              'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
          })
          .exactOptional(),
        unsetFairnessWeightOverrides: z
          .array(z.string())
          .meta({
            description:
              'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateTaskQueueConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taskQueue: z.string(),
        maxSets: z.int32().exactOptional(),
      }),
    )
    .output(GetWorkerBuildIdCompatibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: t.procedure
    .input(z.object({ namespace: z.string(), taskQueue: z.string() }))
    .output(GetWorkerVersioningRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'task_queue.name': z.string(),
        'taskQueue.name': z.string().exactOptional(),
        'taskQueue.kind': z
          .enum([
            'TASK_QUEUE_KIND_UNSPECIFIED',
            'TASK_QUEUE_KIND_NORMAL',
            'TASK_QUEUE_KIND_STICKY',
            'TASK_QUEUE_KIND_WORKER_COMMANDS',
          ])
          .exactOptional(),
        'taskQueue.normalName': z.string().exactOptional(),
        taskQueueType: z
          .enum([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ])
          .exactOptional(),
        reportStats: z.boolean().exactOptional(),
        reportConfig: z.boolean().exactOptional(),
        includeTaskQueueStatus: z.boolean().exactOptional(),
        apiMode: z
          .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
          .exactOptional(),
        'versions.buildIds': z.array(z.string()).exactOptional(),
        'versions.unversioned': z.boolean().exactOptional(),
        'versions.allActive': z.boolean().exactOptional(),
        taskQueueTypes: z
          .array(
            z.enum([
              'TASK_QUEUE_TYPE_UNSPECIFIED',
              'TASK_QUEUE_TYPE_WORKFLOW',
              'TASK_QUEUE_TYPE_ACTIVITY',
              'TASK_QUEUE_TYPE_NEXUS',
            ]),
          )
          .exactOptional(),
        reportPollers: z.boolean().exactOptional(),
        reportTaskReachability: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeTaskQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceUpdate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        updateInfo: UpdateNamespaceInfoSchema.exactOptional(),
        config: NamespaceConfigSchema.exactOptional(),
        replicationConfig: NamespaceReplicationConfigSchema.exactOptional(),
        securityToken: z.string().exactOptional(),
        deleteBadBinary: z.string().exactOptional(),
        promoteNamespace: z
          .boolean()
          .meta({
            description:
              'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        deploymentVersion: WorkerDeploymentVersionSchema.meta({
          description: 'Required.',
        }).exactOptional(),
        computeConfig: ComputeConfigSchema.meta({
          description:
            'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorkerDeploymentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          reportTaskQueueStats: z.boolean().exactOptional(),
        }),
      )
      .output(DescribeWorkerDeploymentVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          skipDrainage: z.boolean().exactOptional(),
          identity: z.string().exactOptional(),
        }),
      )
      .output(DeleteWorkerDeploymentVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          deploymentVersion: WorkerDeploymentVersionSchema.meta({
            description: 'Required.',
          }).exactOptional(),
          computeConfigScalingGroups: z
            .record(z.string(), ComputeConfigScalingGroupUpdateSchema)
            .meta({
              description:
                'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
            })
            .exactOptional(),
          removeComputeConfigScalingGroups: z
            .array(z.string())
            .meta({
              description:
                'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
            })
            .exactOptional(),
          identity: z
            .string()
            .meta({
              description: 'Optional. The identity of the client who initiated this request.',
            })
            .exactOptional(),
          requestId: z
            .string()
            .meta({
              description:
                'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
            })
            .exactOptional(),
        }),
      )
      .output(UpdateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z
            .string()
            .meta({ description: 'Deprecated. Use `deployment_version`.' })
            .exactOptional(),
          deploymentVersion: WorkerDeploymentVersionSchema.meta({
            description: 'Required.',
          }).exactOptional(),
          upsertEntries: z.record(z.string(), PayloadSchema).exactOptional(),
          removeEntries: z
            .array(z.string())
            .meta({ description: 'List of keys to remove from the metadata.' })
            .exactOptional(),
          identity: z
            .string()
            .meta({
              description: 'Optional. The identity of the client who initiated this request.',
            })
            .exactOptional(),
        }),
      )
      .output(UpdateWorkerDeploymentVersionMetadataResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          deploymentVersion: WorkerDeploymentVersionSchema.meta({
            description: 'Required.',
          }).exactOptional(),
          computeConfigScalingGroups: z
            .record(z.string(), ComputeConfigScalingGroupUpdateSchema)
            .meta({
              description:
                'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
            })
            .exactOptional(),
          removeComputeConfigScalingGroups: z
            .array(z.string())
            .meta({
              description:
                'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
            })
            .exactOptional(),
          identity: z
            .string()
            .meta({
              description: 'Optional. The identity of the client who initiated this request.',
            })
            .exactOptional(),
        }),
      )
      .output(ValidateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceWorkerDeployments: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkerDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(z.object({ namespace: z.string(), deploymentName: z.string() }))
    .output(DescribeWorkerDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this create request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        version: z.string().meta({ description: 'Deprecated. Use `build_id`.' }).exactOptional(),
        buildId: z
          .string()
          .meta({
            description:
              'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
          })
          .exactOptional(),
        conflictToken: z
          .string()
          .meta({
            description:
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
        ignoreMissingTaskQueues: z
          .boolean()
          .meta({
            description:
              'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
          })
          .exactOptional(),
        allowNoPollers: z
          .boolean()
          .meta({
            description:
              'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
          })
          .exactOptional(),
      }),
    )
    .output(SetWorkerDeploymentCurrentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        managerIdentity: z
          .string()
          .meta({
            description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
          })
          .exactOptional(),
        self: z
          .boolean()
          .meta({ description: 'True will set `manager_identity` to `identity`.' })
          .exactOptional(),
        conflictToken: z
          .string()
          .meta({
            description:
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Required. The identity of the client who initiated this request.' })
          .exactOptional(),
      }),
    )
    .output(SetWorkerDeploymentManagerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        version: z.string().meta({ description: 'Deprecated. Use `build_id`.' }).exactOptional(),
        buildId: z
          .string()
          .meta({
            description:
              'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
          })
          .exactOptional(),
        percentage: z
          .float32()
          .meta({ description: 'Ramp percentage to set. Valid range: [0,100].' })
          .exactOptional(),
        conflictToken: z
          .string()
          .meta({
            description:
              "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
        ignoreMissingTaskQueues: z
          .boolean()
          .meta({
            description:
              "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
          })
          .exactOptional(),
        allowNoPollers: z
          .boolean()
          .meta({
            description:
              'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
          })
          .exactOptional(),
      }),
    )
    .output(SetWorkerDeploymentRampingVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerTaskReachability: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        buildIds: z.array(z.string()).exactOptional(),
        taskQueues: z.array(z.string()).exactOptional(),
        reachability: z
          .enum([
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ])
          .exactOptional(),
      }),
    )
    .output(GetWorkerTaskReachabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkers: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        includeSystemWorkers: z.boolean().exactOptional(),
      }),
    )
    .output(ListWorkersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey: t.procedure
    .input(z.object({ namespace: z.string(), workerInstanceKey: z.string() }))
    .output(DescribeWorkerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersFetchConfig: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description: 'Reason for sending worker command, can be used for audit purpose.',
          })
          .exactOptional(),
        selector: WorkerSelectorSchema.meta({
          description:
            'Defines which workers should receive this command.\n only single worker is supported at this time.',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
          .exactOptional(),
      }),
    )
    .output(FetchWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersHeartbeat: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        workerHeartbeat: z.array(WorkerHeartbeatSchema).exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
          .exactOptional(),
      }),
    )
    .output(RecordWorkerHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersUpdateConfig: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description: 'Reason for sending worker command, can be used for audit purpose.',
          })
          .exactOptional(),
        workerConfig: WorkerConfigSchema.meta({
          description:
            'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Controls which fields from `worker_config` will be applied' })
          .exactOptional(),
        selector: WorkerSelectorSchema.meta({
          description: 'Defines which workers should receive this command.',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
          .exactOptional(),
      }),
    )
    .output(UpdateWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowCount: t.procedure
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(z.object({ namespace: z.string(), nextPageToken: z.string().exactOptional() }))
    .output(ListWorkflowRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        spec: WorkflowRuleSpecSchema.meta({
          description: 'The rule specification .',
        }).exactOptional(),
        forceScan: z
          .boolean()
          .meta({
            description:
              'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe requests. Typically should be UUID.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({
            description:
              'Identity of the actor who created the rule. Will be stored with the rule.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Rule description.Will be stored with the rule.' })
          .exactOptional(),
      }),
    )
    .output(CreateWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DescribeWorkflowRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DeleteWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflows: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
      }),
    )
    .output(DescribeWorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        waitNewEvent: z.boolean().exactOptional(),
        historyEventFilterType: z
          .enum([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ])
          .exactOptional(),
        skipArchival: z.boolean().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'query.query_type': z.string(),
        execution: WorkflowExecutionSchema.exactOptional(),
        query: WorkflowQuerySchema.exactOptional(),
        queryRejectCondition: z
          .enum([
            'QUERY_REJECT_CONDITION_UNSPECIFIED',
            'QUERY_REJECT_CONDITION_NONE',
            'QUERY_REJECT_CONDITION_NOT_OPEN',
            'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
          ])
          .meta({
            description:
              'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
          })
          .exactOptional(),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        execution: WorkflowExecutionSchema.meta({
          description: 'Execution info of the workflow which scheduled this activity',
        }).exactOptional(),
        id: z.string().exactOptional(),
        spec: WorkflowRuleSpecSchema.meta({
          description: 'Note: Rule ID and expiration date are not used in the trigger request.',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
      }),
    )
    .output(TriggerWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        workflowType: WorkflowTypeSchema.exactOptional(),
        taskQueue: TaskQueueSchema.exactOptional(),
        input: PayloadsSchema.meta({
          description:
            'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
        }).exactOptional(),
        workflowExecutionTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description: 'Total workflow execution timeout including retries and continue as new.',
          })
          .exactOptional(),
        workflowRunTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({ description: 'Timeout of a single workflow run.' })
          .exactOptional(),
        workflowTaskTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({ description: 'Timeout of a single workflow task.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'A unique identifier for this start request. Typically UUIDv4.' })
          .exactOptional(),
        workflowIdReusePolicy: z
          .enum([
            'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
            'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
            'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
            'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
            'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
          ])
          .meta({
            description:
              'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
          })
          .exactOptional(),
        workflowIdConflictPolicy: z
          .enum([
            'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
            'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
            'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
            'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
          ])
          .meta({
            description:
              'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
          })
          .exactOptional(),
        retryPolicy: RetryPolicySchema.meta({
          description:
            'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
        }).exactOptional(),
        cronSchedule: z
          .string()
          .meta({
            description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
          })
          .exactOptional(),
        memo: MemoSchema.exactOptional(),
        searchAttributes: SearchAttributesSchema.exactOptional(),
        header: HeaderSchema.exactOptional(),
        requestEagerExecution: z
          .boolean()
          .meta({
            description:
              'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
          })
          .exactOptional(),
        continuedFailure: FailureSchema.meta({
          description:
            'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
        }).exactOptional(),
        lastCompletionResult: PayloadsSchema.exactOptional(),
        workflowStartDelay: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
          })
          .exactOptional(),
        completionCallbacks: z
          .array(CallbackSchema)
          .meta({
            description:
              "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
          })
          .exactOptional(),
        userMetadata: UserMetadataSchema.meta({
          description:
            'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
        }).exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({ description: 'Links to be associated with the workflow.' })
          .exactOptional(),
        versioningOverride: VersioningOverrideSchema.meta({
          description:
            'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
        }).exactOptional(),
        onConflictOptions: OnConflictOptionsSchema.meta({
          description:
            "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
        }).exactOptional(),
        priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
        eagerWorkerDeploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description:
            'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
        }).exactOptional(),
        timeSkippingConfig: TimeSkippingConfigSchema.meta({
          description: 'Time-skipping configuration. If not set, time skipping is disabled.',
        }).exactOptional(),
      }),
    )
    .output(StartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        result: PayloadsSchema.meta({
          description: 'The serialized result of activity execution',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        failure: FailureSchema.meta({
          description: 'Detailed failure information',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        lastHeartbeatDetails: PayloadsSchema.meta({
          description: 'Additional details to be stored as last activity heartbeat',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description:
            'Arbitrary data, of which the most recent call is kept, to store for this activity',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z.string().meta({ description: 'Reason to pause the activity.' }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe pause requests.' })
          .exactOptional(),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({
            description:
              'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
          })
          .exactOptional(),
        keepPaused: z
          .boolean()
          .meta({ description: 'If activity is paused, it will remain paused after reset' })
          .exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          })
          .exactOptional(),
        restoreOriginalOptions: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
          })
          .exactOptional(),
        details: PayloadsSchema.meta({
          description: 'Serialized additional information to attach to the cancellation',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        deploymentOptions: WorkerDeploymentOptionsSchema.meta({
          description: 'Worker deployment options that user has set in the worker.',
        }).exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        resetAttempts: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the number of attempts.' })
          .exactOptional(),
        resetHeartbeat: z
          .boolean()
          .meta({ description: 'Providing this flag will also reset the heartbeat details.' })
          .exactOptional(),
        reason: z.string().meta({ description: 'Reason to unpause the activity.' }).exactOptional(),
        jitter: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'If set, the activity will start at a random time within the specified jitter duration.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        activityId: z.string(),
        runId: z
          .string()
          .meta({ description: 'Run ID of the workflow or standalone activity.' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request' })
          .exactOptional(),
        activityOptions: ActivityOptionsSchema.meta({
          description:
            'Activity options. Partial updates are accepted and controlled by update_mask',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Controls which fields from `activity_options` will be applied' })
          .exactOptional(),
        restoreOriginal: z
          .boolean()
          .meta({
            description:
              'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Reason to pause the workflow execution.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
      }),
    )
    .output(PauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        signalName: z.string(),
        workflowType: WorkflowTypeSchema.exactOptional(),
        taskQueue: TaskQueueSchema.meta({
          description: 'The task queue to start this workflow on, if it will be started',
        }).exactOptional(),
        input: PayloadsSchema.meta({
          description:
            'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
        }).exactOptional(),
        workflowExecutionTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description: 'Total workflow execution timeout including retries and continue as new',
          })
          .exactOptional(),
        workflowRunTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({ description: 'Timeout of a single workflow run' })
          .exactOptional(),
        workflowTaskTimeout: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({ description: 'Timeout of a single workflow task' })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe signal w/ start requests' })
          .exactOptional(),
        workflowIdReusePolicy: z
          .enum([
            'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
            'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
            'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
            'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
            'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
          ])
          .meta({
            description:
              'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
          })
          .exactOptional(),
        workflowIdConflictPolicy: z
          .enum([
            'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
            'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
            'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
            'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
          ])
          .meta({
            description:
              'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
          })
          .exactOptional(),
        signalInput: PayloadsSchema.meta({
          description: 'Serialized value(s) to provide with the signal',
        }).exactOptional(),
        control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
        retryPolicy: RetryPolicySchema.meta({
          description: 'Retry policy for the workflow',
        }).exactOptional(),
        cronSchedule: z
          .string()
          .meta({
            description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
          })
          .exactOptional(),
        memo: MemoSchema.exactOptional(),
        searchAttributes: SearchAttributesSchema.exactOptional(),
        header: HeaderSchema.exactOptional(),
        workflowStartDelay: z
          .string()
          .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .meta({
            description:
              'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
          })
          .exactOptional(),
        userMetadata: UserMetadataSchema.meta({
          description:
            'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
        }).exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({
            description:
              'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
          })
          .exactOptional(),
        versioningOverride: VersioningOverrideSchema.meta({
          description:
            'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
        }).exactOptional(),
        priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
        timeSkippingConfig: TimeSkippingConfigSchema.meta({
          description: 'Time-skipping configuration. If not set, time skipping is disabled.',
        }).exactOptional(),
      }),
    )
    .output(SignalWithStartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        workflowId: z.string(),
        runId: z
          .string()
          .meta({
            description:
              'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the client who initiated this request.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Reason to unpause the workflow execution.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
          })
          .exactOptional(),
      }),
    )
    .output(UnpauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        workflowExecution: WorkflowExecutionSchema.exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe cancellation requests' })
          .exactOptional(),
        firstExecutionRunId: z
          .string()
          .meta({
            description:
              'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Reason for requesting the cancellation' })
          .exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({ description: 'Links to be associated with the WorkflowExecutionCanceled event.' })
          .exactOptional(),
      }),
    )
    .output(RequestCancelWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        workflowExecution: WorkflowExecutionSchema.meta({
          description:
            'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
        }).exactOptional(),
        reason: z.string().exactOptional(),
        workflowTaskFinishEventId: z
          .string()
          .meta({
            description:
              'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Used to de-dupe reset requests' })
          .exactOptional(),
        resetReapplyType: z
          .enum([
            'RESET_REAPPLY_TYPE_UNSPECIFIED',
            'RESET_REAPPLY_TYPE_SIGNAL',
            'RESET_REAPPLY_TYPE_NONE',
            'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
          ])
          .meta({ description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' })
          .exactOptional(),
        resetReapplyExcludeTypes: z
          .array(
            z.enum([
              'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
              'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
              'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
              'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
              'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
            ]),
          )
          .meta({ description: 'Event types not to be reapplied' })
          .exactOptional(),
        postResetOperations: z
          .array(PostResetOperationSchema)
          .meta({
            description:
              'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
      }),
    )
    .output(ResetWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        signalName: z.string(),
        workflowExecution: WorkflowExecutionSchema.exactOptional(),
        input: PayloadsSchema.meta({
          description: 'Serialized value(s) to provide with the signal',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        requestId: z.string().meta({ description: 'Used to de-dupe sent signals' }).exactOptional(),
        control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
        header: HeaderSchema.meta({
          description:
            'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
        }).exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({ description: 'Links to be associated with the WorkflowExecutionSignaled event.' })
          .exactOptional(),
      }),
    )
    .output(SignalWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        workflowExecution: WorkflowExecutionSchema.exactOptional(),
        reason: z.string().exactOptional(),
        details: PayloadsSchema.meta({
          description: 'Serialized additional information to attach to the termination event',
        }).exactOptional(),
        identity: z
          .string()
          .meta({ description: 'The identity of the worker/client' })
          .exactOptional(),
        firstExecutionRunId: z
          .string()
          .meta({
            description:
              'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
          })
          .exactOptional(),
        links: z
          .array(LinkSchema)
          .meta({
            description: 'Links to be associated with the WorkflowExecutionTerminated event.',
          })
          .exactOptional(),
      }),
    )
    .output(TerminateWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        workflowExecution: WorkflowExecutionSchema.meta({
          description:
            'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
        }).exactOptional(),
        workflowExecutionOptions: WorkflowExecutionOptionsSchema.meta({
          description:
            'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
          })
          .exactOptional(),
        identity: z
          .string()
          .meta({ description: 'Optional. The identity of the client who initiated this request.' })
          .exactOptional(),
      }),
    )
    .output(UpdateWorkflowExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName:
    t.procedure
      .input(
        z.object({
          namespace: z.string(),
          'workflow_execution.workflow_id': z.string(),
          'request.input.name': z.string(),
          workflowExecution: WorkflowExecutionSchema.meta({
            description:
              'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
          }).exactOptional(),
          firstExecutionRunId: z
            .string()
            .meta({
              description:
                'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
            })
            .exactOptional(),
          waitPolicy: WaitPolicySchema.meta({
            description:
              "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
          }).exactOptional(),
          request: RequestSchema.meta({
            description:
              'The request information that will be delivered all the way down to the\n Workflow Execution.',
          }).exactOptional(),
        }),
      )
      .output(UpdateWorkflowExecutionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NexusEndpoints: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NexusEndpointsId: t.procedure
    .input(z.object({ id: z.string(), version: z.string().exactOptional() }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpointsIdUpdate: t.procedure
    .input(
      z.object({
        id: z.string(),
        version: z
          .string()
          .meta({ description: 'Data version for this endpoint. Must match current version.' })
          .exactOptional(),
        spec: EndpointSpecSchema.exactOptional(),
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
