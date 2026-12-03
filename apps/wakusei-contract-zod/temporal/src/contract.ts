import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiV1ClusterInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/cluster-info',
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
    })
    .output(GetClusterInfoResponseSchema),
  getApiV1Namespaces: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces',
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
    })
    .input(
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        'namespaceFilter.includeDeleted': z.stringbool().exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema),
  postApiV1Namespaces: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces',
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
    })
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema),
  getApiV1NamespacesNamespace: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}',
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        id: z.string().exactOptional(),
        weakConsistency: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeNamespaceResponseSchema),
  getApiV1NamespacesNamespaceActivities: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/activities',
      tags: ['WorkflowService'],
      description:
        'ListActivityExecutions is a visibility API to list activity executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListActivityExecutionsResponseSchema),
  postApiV1NamespacesNamespaceActivitiesDeprecatedPause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities-deprecated/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivity pauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be paused\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n - The activity should respond to the cancellation accordingly.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer PauseActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(PauseActivityResponseSchema),
  postApiV1NamespacesNamespaceActivitiesDeprecatedReset: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities-deprecated/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivity resets the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be reset.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag),\n\n Flags:\n\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n If the activity currently paused it will be unpaused, unless 'keep_paused' flag is provided.\n 'reset_heartbeats': the activity heartbeat timer and heartbeats will be reset.\n 'keep_paused': if the activity is paused, it will remain paused.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.\n This API will be deprecated soon and replaced with a newer ResetActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(ResetActivityResponseSchema),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities-deprecated/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivity unpauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be unpaused.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Flags:\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n 'reset_attempts': the number of attempts will be reset.\n 'reset_heartbeat': the activity heartbeat timer and heartbeats will be reset.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer UnpauseActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(UnpauseActivityResponseSchema),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities-deprecated/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityOptions is called by the client to update the options of an activity by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be updated.\n This API will be deprecated soon and replaced with a newer UpdateActivityExecutionOptions that is better named and\n structured to work well for standalone activities.',
    })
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
    .output(UpdateActivityOptionsResponseSchema),
  getApiV1NamespacesNamespaceActivitiesActivityId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}',
      tags: ['WorkflowService'],
      description:
        'DescribeActivityExecution returns information about an activity execution.\n It can be used to:\n - Get current activity info without waiting\n - Long-poll for next state change and return new activity info\n Response can optionally include activity input or outcome (if the activity has completed).',
    })
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}',
      tags: ['WorkflowService'],
      description:
        'StartActivityExecution starts a new activity execution.\n\n Returns an `ActivityExecutionAlreadyStarted` error if an instance already exists with same activity ID in this namespace\n unless permitted by the specified ID conflict policy.',
    })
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
    .output(StartActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/cancel',
      tags: ['WorkflowService'],
      description:
        'RequestCancelActivityExecution requests cancellation of an activity execution.\n\n Cancellation is cooperative: this call records the request, but the activity must detect and\n acknowledge it for the activity to reach CANCELED status. The cancellation signal is\n delivered via `cancel_requested` in the heartbeat response; SDKs surface this via\n language-idiomatic mechanisms (context cancellation, exceptions, abort signals).',
    })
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
    .output(RequestCancelActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdComplete: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/complete',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCompletedByIdResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdFail: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/fail',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskFailedByIdResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/heartbeat',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RecordActivityTaskHeartbeatByIdResponseSchema),
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcome: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/outcome',
      tags: ['WorkflowService'],
      description:
        'PollActivityExecution long-polls for an activity execution to complete and returns the\n outcome (result or failure).',
    })
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
      }),
    )
    .output(PollActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdPause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(PauseActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdReset: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
    })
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
    .output(ResetActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCanceledByIdResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateActivityExecution terminates an existing activity execution immediately.\n\n Termination does not reach the worker and the activity code cannot react to it. A terminated activity may have a\n running attempt.',
    })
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
    .output(TerminateActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(UnpauseActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activities/{activityId}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
    })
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
    .output(UpdateActivityExecutionOptionsResponseSchema),
  postApiV1NamespacesNamespaceActivityComplete: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activity-complete',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskCompleted is called by workers when they successfully complete an activity\n task.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_COMPLETED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskCompletedResponseSchema),
  getApiV1NamespacesNamespaceActivityCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/activity-count',
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountActivityExecutionsResponseSchema),
  postApiV1NamespacesNamespaceActivityFail: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activity-fail',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n This results in a new `ACTIVITY_TASK_FAILED` event being written to the workflow history and\n a new workflow task created for the workflow. Fails with `NotFound` if the task token is no\n longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskFailedResponseSchema),
  postApiV1NamespacesNamespaceActivityHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activity-heartbeat',
      tags: ['WorkflowService'],
      description:
        'RecordActivityTaskHeartbeat is optionally called by workers while they execute activities.\n\n If a worker fails to heartbeat within the `heartbeat_timeout` interval for the activity task,\n then the current attempt times out. Depending on RetryPolicy, this may trigger a retry or\n time out the activity.\n\n For workflow activities, an `ACTIVITY_TASK_TIMED_OUT` event will be written to the workflow\n history. Calling `RecordActivityTaskHeartbeat` will fail with `NotFound` in such situations,\n in that event, the SDK should request cancellation of the activity.\n\n The request may contain response `details` which will be persisted by the server and may be\n used by the activity to checkpoint progress. The `cancel_requested` field in the response\n indicates whether cancellation has been requested for the activity.',
    })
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
    .output(RecordActivityTaskHeartbeatResponseSchema),
  postApiV1NamespacesNamespaceActivityResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/activity-resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_CANCELED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskCanceledResponseSchema),
  getApiV1NamespacesNamespaceArchivedWorkflows: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/archived-workflows',
      tags: ['WorkflowService'],
      description:
        'ListArchivedWorkflowExecutions is a visibility API to list archived workflow executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListArchivedWorkflowExecutionsResponseSchema),
  getApiV1NamespacesNamespaceBatchOperations: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/batch-operations',
      tags: ['WorkflowService'],
      description: 'ListBatchOperations returns a list of batch operations',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBatchOperationsResponseSchema),
  getApiV1NamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'DescribeBatchOperation returns the information about a batch operation',
    })
    .input(z.object({ namespace: z.string(), jobId: z.string() }))
    .output(DescribeBatchOperationResponseSchema),
  postApiV1NamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
    })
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
    .output(StartBatchOperationResponseSchema),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/batch-operations/{jobId}/stop',
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
    })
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
    .output(StopBatchOperationResponseSchema),
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/current-deployment/{deployment.series_name}',
      tags: ['WorkflowService'],
      description:
        'Sets a deployment as the current deployment for its deployment series. Can optionally update\n the metadata of the deployment as well.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `SetWorkerDeploymentCurrentVersion`.',
    })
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
    .output(SetCurrentDeploymentResponseSchema),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/current-deployment/{seriesName}',
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
    })
    .input(z.object({ namespace: z.string(), seriesName: z.string() }))
    .output(GetCurrentDeploymentResponseSchema),
  getApiV1NamespacesNamespaceDeployments: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/deployments',
      tags: ['WorkflowService'],
      description:
        'Lists worker deployments in the namespace. Optionally can filter based on deployment series\n name.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `ListWorkerDeployments`.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        seriesName: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
      tags: ['WorkflowService'],
      description:
        'Describes a worker deployment.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DescribeWorkerDeploymentVersion`.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    )
    .output(DescribeDeploymentResponseSchema),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
      tags: ['WorkflowService'],
      description:
        "Returns the reachability level of a worker deployment to help users decide when it is time\n to decommission a deployment. Reachability level is calculated based on the deployment's\n `status` and existing workflows that depend on the given deployment for their execution.\n Calculating reachability is relatively expensive. Therefore, server might return a recently\n cached value. In such a case, the `last_update_time` will inform you about the actual\n reachability calculation time.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DrainageInfo` returned by `DescribeWorkerDeploymentVersion`.",
    })
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    )
    .output(GetDeploymentReachabilityResponseSchema),
  getApiV1NamespacesNamespaceNexusOperationCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/nexus-operation-count',
      tags: ['WorkflowService'],
      description:
        'CountNexusOperationExecutions is a visibility API to count Nexus operations in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountNexusOperationExecutionsResponseSchema),
  getApiV1NamespacesNamespaceNexusOperations: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/nexus-operations',
      tags: ['WorkflowService'],
      description:
        'ListNexusOperationExecutions is a visibility API to list Nexus operations in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListNexusOperationExecutionsResponseSchema),
  getApiV1NamespacesNamespaceNexusOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}',
      tags: ['WorkflowService'],
      description:
        'DescribeNexusOperationExecution returns information about a Nexus operation.\n Supported use cases include:\n - Get current operation info without waiting\n - Long-poll for next state change and return new operation info\n Response can optionally include operation input or outcome (if the operation has completed).',
    })
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeNexusOperationExecutionResponseSchema),
  postApiV1NamespacesNamespaceNexusOperationsOperationId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}',
      tags: ['WorkflowService'],
      description:
        'StartNexusOperationExecution starts a new Nexus operation.\n\n Returns a `NexusOperationExecutionAlreadyStarted` error if an instance already exists with same operation ID in this\n namespace unless permitted by the specified ID conflict policy.',
    })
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
    .output(StartNexusOperationExecutionResponseSchema),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
      tags: ['WorkflowService'],
      description:
        'RequestCancelNexusOperationExecution requests cancellation of a Nexus operation.\n\n Requesting to cancel an operation does not automatically transition the operation to canceled status.\n The operation will only transition to canceled status if it supports cancellation and the handler\n processes the cancellation request.',
    })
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
    .output(RequestCancelNexusOperationExecutionResponseSchema),
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/poll',
      tags: ['WorkflowService'],
      description:
        'PollNexusOperationExecution long-polls for a Nexus operation for a given wait stage to complete and returns\n the outcome (result or failure).',
    })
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
    .output(PollNexusOperationExecutionResponseSchema),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateNexusOperationExecution terminates an existing Nexus operation immediately.\n\n Termination happens immediately and the operation handler cannot react to it. A terminated operation will have\n its outcome set to a failure with a termination reason.',
    })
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
    .output(TerminateNexusOperationExecutionResponseSchema),
  getApiV1NamespacesNamespaceScheduleCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedule-count',
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountSchedulesResponseSchema),
  getApiV1NamespacesNamespaceSchedules: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedules',
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListSchedulesResponseSchema),
  getApiV1NamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Returns the schedule description and current state of an existing schedule.',
    })
    .input(z.object({ namespace: z.string(), scheduleId: z.string() }))
    .output(DescribeScheduleResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
    })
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
    .output(CreateScheduleResponseSchema),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
    })
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteScheduleResponseSchema),
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
      tags: ['WorkflowService'],
      description: 'Lists matching times within a range.',
    })
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListScheduleMatchingTimesResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/patch',
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
    })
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
    .output(PatchScheduleResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/update',
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
    })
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
    .output(UpdateScheduleResponseSchema),
  getApiV1NamespacesNamespaceSearchAttributes: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/search-attributes',
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
    })
    .input(z.object({ namespace: z.string() }))
    .output(ListSearchAttributesResponseSchema),
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
      tags: ['WorkflowService'],
      description:
        'Updates task queue configuration.\n For the overall queue rate limit: the rate limit set by this api overrides the worker-set rate limit,\n which uncouples the rate limit from the worker lifecycle.\n If the overall queue rate limit is unset, the worker-set rate limit takes effect.',
    })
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
    .output(UpdateTaskQueueConfigResponseSchema),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
      tags: ['WorkflowService'],
      description:
        'Deprecated. Use `GetWorkerVersioningRules`.\n Fetches the worker build id versioning sets for a task queue.',
    })
    .input(
      z.object({
        namespace: z.string(),
        taskQueue: z.string(),
        maxSets: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(GetWorkerBuildIdCompatibilityResponseSchema),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
      tags: ['WorkflowService'],
      description:
        'Fetches the Build ID assignment and redirect rules for a Task Queue.\n WARNING: Worker Versioning is not yet stable and the API and behavior may change incompatibly.',
    })
    .input(z.object({ namespace: z.string(), taskQueue: z.string() }))
    .output(GetWorkerVersioningRulesResponseSchema),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueName: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/task-queues/{task_queue.name}',
      tags: ['WorkflowService'],
      description:
        'DescribeTaskQueue returns the following information about the target task queue, broken down by Build ID:\n   - List of pollers\n   - Workflow Reachability status\n   - Backlog info for Workflow and/or Activity tasks',
    })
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
        reportStats: z.stringbool().exactOptional(),
        reportConfig: z.stringbool().exactOptional(),
        includeTaskQueueStatus: z.stringbool().exactOptional(),
        apiMode: z
          .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
          .exactOptional(),
        'versions.buildIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'versions.unversioned': z.stringbool().exactOptional(),
        'versions.allActive': z.stringbool().exactOptional(),
        taskQueueTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          )
          .exactOptional(),
        reportPollers: z.stringbool().exactOptional(),
        reportTaskReachability: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeTaskQueueResponseSchema),
  postApiV1NamespacesNamespaceUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/update',
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
    })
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
    .output(UpdateNamespaceResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment Version.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
    })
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
    .output(CreateWorkerDeploymentVersionResponseSchema),
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    oc
      .route({
        method: 'GET',
        path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
        tags: ['WorkflowService'],
        description:
          'Describes a worker deployment version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          reportTaskQueueStats: z.stringbool().exactOptional(),
        }),
      )
      .output(DescribeWorkerDeploymentVersionResponseSchema),
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    oc
      .route({
        method: 'DELETE',
        path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
        tags: ['WorkflowService'],
        description:
          'Used for manual deletion of Versions. User can delete a Version only when all the\n following conditions are met:\n  - It is not the Current or Ramping Version of its Deployment.\n  - It has no active pollers (none of the task queues in the Version have pollers)\n  - It is not draining (see WorkerDeploymentVersionInfo.drainage_info). This condition\n    can be skipped by passing `skip-drainage=true`.\n Experimental. This API might significantly change or be removed in a future release.',
      })
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          skipDrainage: z.stringbool().exactOptional(),
          identity: z.string().exactOptional(),
        }),
      )
      .output(DeleteWorkerDeploymentVersionResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
        tags: ['WorkflowService'],
        description:
          'Updates the compute config attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(UpdateWorkerDeploymentVersionComputeConfigResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
        tags: ['WorkflowService'],
        description:
          'Updates the user-given metadata attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(UpdateWorkerDeploymentVersionMetadataResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
        tags: ['WorkflowService'],
        description:
          'Validates the compute config without attaching it to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(ValidateWorkerDeploymentVersionComputeConfigResponseSchema),
  getApiV1NamespacesNamespaceWorkerDeployments: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/worker-deployments',
      tags: ['WorkflowService'],
      description:
        'Lists all Worker Deployments that are tracked in the Namespace.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkerDeploymentsResponseSchema),
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Describes a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(z.object({ namespace: z.string(), deploymentName: z.string() }))
    .output(DescribeWorkerDeploymentResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
    })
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
    .output(CreateWorkerDeploymentResponseSchema),
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Deletes records of (an old) Deployment. A deployment can only be deleted if\n it has no Version in it.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteWorkerDeploymentResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
      tags: ['WorkflowService'],
      description:
        'Set/unset the Current Version of a Worker Deployment. Automatically unsets the Ramping\n Version if it is the Version being set as Current.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentCurrentVersionResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
      tags: ['WorkflowService'],
      description:
        'Set/unset the ManagerIdentity of a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentManagerResponseSchema),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
      tags: ['WorkflowService'],
      description:
        'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage. Can be used for\n gradual ramp to unversioned workers too.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentRampingVersionResponseSchema),
  getApiV1NamespacesNamespaceWorkerTaskReachability: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/worker-task-reachability',
      tags: ['WorkflowService'],
      description:
        "Deprecated. Use `DescribeTaskQueue`.\n\n Fetches task reachability to determine whether a worker may be retired.\n The request may specify task queues to query for or let the server fetch all task queues mapped to the given\n build IDs.\n\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
    })
    .input(
      z.object({
        namespace: z.string(),
        buildIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taskQueues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .output(GetWorkerTaskReachabilityResponseSchema),
  getApiV1NamespacesNamespaceWorkers: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workers',
      tags: ['WorkflowService'],
      description:
        'ListWorkers is a visibility API to list worker status information in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        includeSystemWorkers: z.stringbool().exactOptional(),
      }),
    )
    .output(ListWorkersResponseSchema),
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
      tags: ['WorkflowService'],
      description: 'DescribeWorker returns information about the specified worker.',
    })
    .input(z.object({ namespace: z.string(), workerInstanceKey: z.string() }))
    .output(DescribeWorkerResponseSchema),
  postApiV1NamespacesNamespaceWorkersFetchConfig: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workers/fetch-config',
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
    })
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
    .output(FetchWorkerConfigResponseSchema),
  postApiV1NamespacesNamespaceWorkersHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workers/heartbeat',
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
    })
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
    .output(RecordWorkerHeartbeatResponseSchema),
  postApiV1NamespacesNamespaceWorkersUpdateConfig: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workers/update-config',
      tags: ['WorkflowService'],
      description:
        'UpdateWorkerConfig updates the worker configuration of one or more workers.\n Can be used to partially update the worker configuration.\n Can be used to update the configuration of multiple workers.',
    })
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
    .output(UpdateWorkerConfigResponseSchema),
  getApiV1NamespacesNamespaceWorkflowCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-count',
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountWorkflowExecutionsResponseSchema),
  getApiV1NamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
    })
    .input(z.object({ namespace: z.string(), nextPageToken: z.string().exactOptional() }))
    .output(ListWorkflowRulesResponseSchema),
  postApiV1NamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description:
        'Create a new workflow rule. The rules are used to control the workflow execution.\n The rule will be applied to all running and new workflows in the namespace.\n If the rule with such ID already exist this call will fail\n Note: the rules are part of namespace configuration and will be stored in the namespace config.\n Namespace config is eventually consistent.',
    })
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
    .output(CreateWorkflowRuleResponseSchema),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
    })
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DescribeWorkflowRuleResponseSchema),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
    })
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DeleteWorkflowRuleResponseSchema),
  getApiV1NamespacesNamespaceWorkflows: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflows',
      tags: ['WorkflowService'],
      description:
        'ListWorkflowExecutions is a visibility API to list workflow executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowExecution returns information about the specified workflow execution.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
      }),
    )
    .output(DescribeWorkflowExecutionResponseSchema),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistory returns the history of specified workflow execution. Fails with\n `NotFound` if the specified workflow execution is unknown to the service.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        waitNewEvent: z.stringbool().exactOptional(),
        historyEventFilterType: z
          .enum([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ])
          .exactOptional(),
        skipArchival: z.stringbool().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryResponseSchema),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistoryReverse returns the history of specified workflow execution in reverse\n order (starting from last event). Fails with`NotFound` if the specified workflow execution is\n unknown to the service.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryReverseResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
      tags: ['WorkflowService'],
      description: 'QueryWorkflow requests a query be executed for a specified workflow execution.',
    })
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
    .output(QueryWorkflowResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
      tags: ['WorkflowService'],
      description:
        'TriggerWorkflowRule allows to:\n  * trigger existing rule for a specific workflow execution;\n  * trigger rule for a specific workflow execution without creating a rule;\n This is useful for one-off operations.',
    })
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
    .output(TriggerWorkflowRuleResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}',
      tags: ['WorkflowService'],
      description:
        'StartWorkflowExecution starts a new workflow execution.\n\n It will create the execution with a `WORKFLOW_EXECUTION_STARTED` event in its history and\n also schedule the first workflow task. Returns `WorkflowExecutionAlreadyStarted`, if an\n instance already exists with same workflow id.',
    })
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
    .output(StartWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCompletedByIdResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskFailedByIdResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RecordActivityTaskHeartbeatByIdResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(PauseActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
    })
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
    .output(ResetActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCanceledByIdResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(UnpauseActivityExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
    })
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
    .output(UpdateActivityExecutionOptionsResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/pause',
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n PauseWorkflowExecution pauses the workflow execution specified in the request. Pausing a workflow execution results in\n - The workflow execution status changes to `PAUSED` and a new WORKFLOW_EXECUTION_PAUSED event is added to the history\n - No new workflow tasks or activity tasks are dispatched.\n   - Any workflow task currently executing on the worker will be allowed to complete.\n   - Any activity task currently executing will be paused.\n - All server-side events will continue to be processed by the server.\n - Queries & Updates on a paused workflow will be rejected.',
    })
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
    .output(PauseWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
      tags: ['WorkflowService'],
      description:
        'SignalWithStartWorkflowExecution is used to ensure a signal is sent to a workflow, even if\n it isn\'t yet started.\n\n If the workflow is running, a `WORKFLOW_EXECUTION_SIGNALED` event is recorded in the history\n and a workflow task is generated.\n\n If the workflow is not running or not found, then the workflow is created with\n `WORKFLOW_EXECUTION_STARTED` and `WORKFLOW_EXECUTION_SIGNALED` events in its history, and a\n workflow task is generated.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "With" is used to indicate combined operation. --)',
    })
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
    .output(SignalWithStartWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflowId}/unpause',
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n UnpauseWorkflowExecution unpauses a previously paused workflow execution specified in the request.\n Unpausing a workflow execution results in\n - The workflow execution status changes to `RUNNING` and a new WORKFLOW_EXECUTION_UNPAUSED event is added to the history\n - Workflow tasks and activity tasks are resumed.',
    })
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
    .output(UnpauseWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
      tags: ['WorkflowService'],
      description:
        "RequestCancelWorkflowExecution is called by workers when they want to request cancellation of\n a workflow execution.\n\n This results in a new `WORKFLOW_EXECUTION_CANCEL_REQUESTED` event being written to the\n workflow history and a new workflow task created for the workflow. It returns success if the requested\n workflow is already closed. It fails with 'NotFound' if the requested workflow doesn't exist.",
    })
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
    .output(RequestCancelWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
      tags: ['WorkflowService'],
      description:
        'ResetWorkflowExecution will reset an existing workflow execution to a specified\n `WORKFLOW_TASK_COMPLETED` event (exclusive). It will immediately terminate the current\n execution instance. "Exclusive" means the identified completed event itself is not replayed\n in the reset history; the preceding `WORKFLOW_TASK_STARTED` event remains and will be marked as failed\n immediately, and a new workflow task will be scheduled to retry it.',
    })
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
    .output(ResetWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
      tags: ['WorkflowService'],
      description:
        'SignalWorkflowExecution is used to send a signal to a running workflow execution.\n\n This results in a `WORKFLOW_EXECUTION_SIGNALED` event recorded in the history and a workflow\n task being created for the execution.',
    })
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
    .output(SignalWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateWorkflowExecution terminates an existing workflow execution by recording a\n `WORKFLOW_EXECUTION_TERMINATED` event in the history and immediately terminating the\n execution instance.',
    })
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
    .output(TerminateWorkflowExecutionResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateWorkflowExecutionOptions partially updates the WorkflowExecutionOptions of an existing workflow execution.',
    })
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
    .output(UpdateWorkflowExecutionOptionsResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
      tags: ['WorkflowService'],
      description: 'Invokes the specified Update function on user Workflow code.',
    })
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
    .output(UpdateWorkflowExecutionResponseSchema),
  getApiV1NexusEndpoints: oc
    .route({
      method: 'GET',
      path: '/api/v1/nexus/endpoints',
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
    })
    .input(
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(ListNexusEndpointsResponseSchema),
  postApiV1NexusEndpoints: oc
    .route({
      method: 'POST',
      path: '/api/v1/nexus/endpoints',
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
    })
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema),
  getApiV1NexusEndpointsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
    })
    .input(z.object({ id: z.string() }))
    .output(GetNexusEndpointResponseSchema),
  deleteApiV1NexusEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
    })
    .input(z.object({ id: z.string(), version: z.string().exactOptional() }))
    .output(DeleteNexusEndpointResponseSchema),
  postApiV1NexusEndpointsIdUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/nexus/endpoints/{id}/update',
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
    })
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
    .output(UpdateNexusEndpointResponseSchema),
  getApiV1SystemInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/system-info',
      tags: ['WorkflowService'],
      description: 'GetSystemInfo returns information about the system.',
    })
    .output(GetSystemInfoResponseSchema),
  getCluster: oc
    .route({
      method: 'GET',
      path: '/cluster',
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
    })
    .output(GetClusterInfoResponseSchema),
  getClusterNamespaces: oc
    .route({
      method: 'GET',
      path: '/cluster/namespaces',
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
    })
    .input(
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        'namespaceFilter.includeDeleted': z.stringbool().exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema),
  postClusterNamespaces: oc
    .route({
      method: 'POST',
      path: '/cluster/namespaces',
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
    })
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema),
  getClusterNamespacesNamespace: oc
    .route({
      method: 'GET',
      path: '/cluster/namespaces/{namespace}',
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        id: z.string().exactOptional(),
        weakConsistency: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeNamespaceResponseSchema),
  getClusterNamespacesNamespaceSearchAttributes: oc
    .route({
      method: 'GET',
      path: '/cluster/namespaces/{namespace}/search-attributes',
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
    })
    .input(z.object({ namespace: z.string() }))
    .output(ListSearchAttributesResponseSchema),
  postClusterNamespacesNamespaceUpdate: oc
    .route({
      method: 'POST',
      path: '/cluster/namespaces/{namespace}/update',
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
    })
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
    .output(UpdateNamespaceResponseSchema),
  getClusterNexusEndpoints: oc
    .route({
      method: 'GET',
      path: '/cluster/nexus/endpoints',
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
    })
    .input(
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(ListNexusEndpointsResponseSchema),
  postClusterNexusEndpoints: oc
    .route({
      method: 'POST',
      path: '/cluster/nexus/endpoints',
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
    })
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema),
  getClusterNexusEndpointsId: oc
    .route({
      method: 'GET',
      path: '/cluster/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
    })
    .input(z.object({ id: z.string() }))
    .output(GetNexusEndpointResponseSchema),
  deleteClusterNexusEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/cluster/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
    })
    .input(z.object({ id: z.string(), version: z.string().exactOptional() }))
    .output(DeleteNexusEndpointResponseSchema),
  postClusterNexusEndpointsIdUpdate: oc
    .route({
      method: 'POST',
      path: '/cluster/nexus/endpoints/{id}/update',
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
    })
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
    .output(UpdateNexusEndpointResponseSchema),
  getNamespacesNamespaceActivities: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/activities',
      tags: ['WorkflowService'],
      description:
        'ListActivityExecutions is a visibility API to list activity executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListActivityExecutionsResponseSchema),
  postNamespacesNamespaceActivitiesDeprecatedPause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities-deprecated/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivity pauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be paused\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n - The activity should respond to the cancellation accordingly.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer PauseActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(PauseActivityResponseSchema),
  postNamespacesNamespaceActivitiesDeprecatedReset: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities-deprecated/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivity resets the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be reset.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag),\n\n Flags:\n\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n If the activity currently paused it will be unpaused, unless 'keep_paused' flag is provided.\n 'reset_heartbeats': the activity heartbeat timer and heartbeats will be reset.\n 'keep_paused': if the activity is paused, it will remain paused.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.\n This API will be deprecated soon and replaced with a newer ResetActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(ResetActivityResponseSchema),
  postNamespacesNamespaceActivitiesDeprecatedUnpause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities-deprecated/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivity unpauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be unpaused.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Flags:\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n 'reset_attempts': the number of attempts will be reset.\n 'reset_heartbeat': the activity heartbeat timer and heartbeats will be reset.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer UnpauseActivityExecution that is better named and\n structured to work well for standalone activities.",
    })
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
    .output(UnpauseActivityResponseSchema),
  postNamespacesNamespaceActivitiesDeprecatedUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities-deprecated/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityOptions is called by the client to update the options of an activity by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be updated.\n This API will be deprecated soon and replaced with a newer UpdateActivityExecutionOptions that is better named and\n structured to work well for standalone activities.',
    })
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
    .output(UpdateActivityOptionsResponseSchema),
  getNamespacesNamespaceActivitiesActivityId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/activities/{activityId}',
      tags: ['WorkflowService'],
      description:
        'DescribeActivityExecution returns information about an activity execution.\n It can be used to:\n - Get current activity info without waiting\n - Long-poll for next state change and return new activity info\n Response can optionally include activity input or outcome (if the activity has completed).',
    })
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}',
      tags: ['WorkflowService'],
      description:
        'StartActivityExecution starts a new activity execution.\n\n Returns an `ActivityExecutionAlreadyStarted` error if an instance already exists with same activity ID in this namespace\n unless permitted by the specified ID conflict policy.',
    })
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
    .output(StartActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdCancel: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/cancel',
      tags: ['WorkflowService'],
      description:
        'RequestCancelActivityExecution requests cancellation of an activity execution.\n\n Cancellation is cooperative: this call records the request, but the activity must detect and\n acknowledge it for the activity to reach CANCELED status. The cancellation signal is\n delivered via `cancel_requested` in the heartbeat response; SDKs surface this via\n language-idiomatic mechanisms (context cancellation, exceptions, abort signals).',
    })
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
    .output(RequestCancelActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdComplete: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/complete',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCompletedByIdResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdFail: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/fail',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskFailedByIdResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdHeartbeat: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/heartbeat',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RecordActivityTaskHeartbeatByIdResponseSchema),
  getNamespacesNamespaceActivitiesActivityIdOutcome: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/activities/{activityId}/outcome',
      tags: ['WorkflowService'],
      description:
        'PollActivityExecution long-polls for an activity execution to complete and returns the\n outcome (result or failure).',
    })
    .input(
      z.object({
        namespace: z.string(),
        activityId: z.string(),
        runId: z.string().exactOptional(),
      }),
    )
    .output(PollActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdPause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(PauseActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdReset: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
    })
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
    .output(ResetActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCanceledByIdResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdTerminate: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateActivityExecution terminates an existing activity execution immediately.\n\n Termination does not reach the worker and the activity code cannot react to it. A terminated activity may have a\n running attempt.',
    })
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
    .output(TerminateActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdUnpause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(UnpauseActivityExecutionResponseSchema),
  postNamespacesNamespaceActivitiesActivityIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activities/{activityId}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
    })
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
    .output(UpdateActivityExecutionOptionsResponseSchema),
  postNamespacesNamespaceActivityComplete: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activity-complete',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskCompleted is called by workers when they successfully complete an activity\n task.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_COMPLETED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskCompletedResponseSchema),
  getNamespacesNamespaceActivityCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/activity-count',
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountActivityExecutionsResponseSchema),
  postNamespacesNamespaceActivityFail: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activity-fail',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n This results in a new `ACTIVITY_TASK_FAILED` event being written to the workflow history and\n a new workflow task created for the workflow. Fails with `NotFound` if the task token is no\n longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskFailedResponseSchema),
  postNamespacesNamespaceActivityHeartbeat: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activity-heartbeat',
      tags: ['WorkflowService'],
      description:
        'RecordActivityTaskHeartbeat is optionally called by workers while they execute activities.\n\n If a worker fails to heartbeat within the `heartbeat_timeout` interval for the activity task,\n then the current attempt times out. Depending on RetryPolicy, this may trigger a retry or\n time out the activity.\n\n For workflow activities, an `ACTIVITY_TASK_TIMED_OUT` event will be written to the workflow\n history. Calling `RecordActivityTaskHeartbeat` will fail with `NotFound` in such situations,\n in that event, the SDK should request cancellation of the activity.\n\n The request may contain response `details` which will be persisted by the server and may be\n used by the activity to checkpoint progress. The `cancel_requested` field in the response\n indicates whether cancellation has been requested for the activity.',
    })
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
    .output(RecordActivityTaskHeartbeatResponseSchema),
  postNamespacesNamespaceActivityResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/activity-resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_CANCELED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
    })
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
    .output(RespondActivityTaskCanceledResponseSchema),
  getNamespacesNamespaceArchivedWorkflows: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/archived-workflows',
      tags: ['WorkflowService'],
      description:
        'ListArchivedWorkflowExecutions is a visibility API to list archived workflow executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListArchivedWorkflowExecutionsResponseSchema),
  getNamespacesNamespaceBatchOperations: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/batch-operations',
      tags: ['WorkflowService'],
      description: 'ListBatchOperations returns a list of batch operations',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBatchOperationsResponseSchema),
  getNamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'DescribeBatchOperation returns the information about a batch operation',
    })
    .input(z.object({ namespace: z.string(), jobId: z.string() }))
    .output(DescribeBatchOperationResponseSchema),
  postNamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
    })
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
    .output(StartBatchOperationResponseSchema),
  postNamespacesNamespaceBatchOperationsJobIdStop: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/batch-operations/{jobId}/stop',
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
    })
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
    .output(StopBatchOperationResponseSchema),
  postNamespacesNamespaceCurrentDeploymentDeploymentSeriesName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/current-deployment/{deployment.series_name}',
      tags: ['WorkflowService'],
      description:
        'Sets a deployment as the current deployment for its deployment series. Can optionally update\n the metadata of the deployment as well.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `SetWorkerDeploymentCurrentVersion`.',
    })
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
    .output(SetCurrentDeploymentResponseSchema),
  getNamespacesNamespaceCurrentDeploymentSeriesName: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/current-deployment/{seriesName}',
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
    })
    .input(z.object({ namespace: z.string(), seriesName: z.string() }))
    .output(GetCurrentDeploymentResponseSchema),
  getNamespacesNamespaceDeployments: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/deployments',
      tags: ['WorkflowService'],
      description:
        'Lists worker deployments in the namespace. Optionally can filter based on deployment series\n name.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `ListWorkerDeployments`.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        seriesName: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema),
  getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
      tags: ['WorkflowService'],
      description:
        'Describes a worker deployment.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DescribeWorkerDeploymentVersion`.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    )
    .output(DescribeDeploymentResponseSchema),
  getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
      tags: ['WorkflowService'],
      description:
        "Returns the reachability level of a worker deployment to help users decide when it is time\n to decommission a deployment. Reachability level is calculated based on the deployment's\n `status` and existing workflows that depend on the given deployment for their execution.\n Calculating reachability is relatively expensive. Therefore, server might return a recently\n cached value. In such a case, the `last_update_time` will inform you about the actual\n reachability calculation time.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DrainageInfo` returned by `DescribeWorkerDeploymentVersion`.",
    })
    .input(
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    )
    .output(GetDeploymentReachabilityResponseSchema),
  getNamespacesNamespaceNexusOperationCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/nexus-operation-count',
      tags: ['WorkflowService'],
      description:
        'CountNexusOperationExecutions is a visibility API to count Nexus operations in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountNexusOperationExecutionsResponseSchema),
  getNamespacesNamespaceNexusOperations: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/nexus-operations',
      tags: ['WorkflowService'],
      description:
        'ListNexusOperationExecutions is a visibility API to list Nexus operations in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListNexusOperationExecutionsResponseSchema),
  getNamespacesNamespaceNexusOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/nexus-operations/{operationId}',
      tags: ['WorkflowService'],
      description:
        'DescribeNexusOperationExecution returns information about a Nexus operation.\n Supported use cases include:\n - Get current operation info without waiting\n - Long-poll for next state change and return new operation info\n Response can optionally include operation input or outcome (if the operation has completed).',
    })
    .input(
      z.object({
        namespace: z.string(),
        operationId: z.string(),
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeNexusOperationExecutionResponseSchema),
  postNamespacesNamespaceNexusOperationsOperationId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/nexus-operations/{operationId}',
      tags: ['WorkflowService'],
      description:
        'StartNexusOperationExecution starts a new Nexus operation.\n\n Returns a `NexusOperationExecutionAlreadyStarted` error if an instance already exists with same operation ID in this\n namespace unless permitted by the specified ID conflict policy.',
    })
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
    .output(StartNexusOperationExecutionResponseSchema),
  postNamespacesNamespaceNexusOperationsOperationIdCancel: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
      tags: ['WorkflowService'],
      description:
        'RequestCancelNexusOperationExecution requests cancellation of a Nexus operation.\n\n Requesting to cancel an operation does not automatically transition the operation to canceled status.\n The operation will only transition to canceled status if it supports cancellation and the handler\n processes the cancellation request.',
    })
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
    .output(RequestCancelNexusOperationExecutionResponseSchema),
  getNamespacesNamespaceNexusOperationsOperationIdPoll: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/nexus-operations/{operationId}/poll',
      tags: ['WorkflowService'],
      description:
        'PollNexusOperationExecution long-polls for a Nexus operation for a given wait stage to complete and returns\n the outcome (result or failure).',
    })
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
    .output(PollNexusOperationExecutionResponseSchema),
  postNamespacesNamespaceNexusOperationsOperationIdTerminate: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateNexusOperationExecution terminates an existing Nexus operation immediately.\n\n Termination happens immediately and the operation handler cannot react to it. A terminated operation will have\n its outcome set to a failure with a termination reason.',
    })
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
    .output(TerminateNexusOperationExecutionResponseSchema),
  getNamespacesNamespaceScheduleCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedule-count',
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountSchedulesResponseSchema),
  getNamespacesNamespaceSchedules: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedules',
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListSchedulesResponseSchema),
  getNamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Returns the schedule description and current state of an existing schedule.',
    })
    .input(z.object({ namespace: z.string(), scheduleId: z.string() }))
    .output(DescribeScheduleResponseSchema),
  postNamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
    })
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
    .output(CreateScheduleResponseSchema),
  deleteNamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
    })
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteScheduleResponseSchema),
  getNamespacesNamespaceSchedulesScheduleIdMatchingTimes: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
      tags: ['WorkflowService'],
      description: 'Lists matching times within a range.',
    })
    .input(
      z.object({
        namespace: z.string(),
        scheduleId: z.string(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListScheduleMatchingTimesResponseSchema),
  postNamespacesNamespaceSchedulesScheduleIdPatch: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}/patch',
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
    })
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
    .output(PatchScheduleResponseSchema),
  postNamespacesNamespaceSchedulesScheduleIdUpdate: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}/update',
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
    })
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
    .output(UpdateScheduleResponseSchema),
  postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
      tags: ['WorkflowService'],
      description:
        'Updates task queue configuration.\n For the overall queue rate limit: the rate limit set by this api overrides the worker-set rate limit,\n which uncouples the rate limit from the worker lifecycle.\n If the overall queue rate limit is unset, the worker-set rate limit takes effect.',
    })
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
    .output(UpdateTaskQueueConfigResponseSchema),
  getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
      tags: ['WorkflowService'],
      description:
        'Deprecated. Use `GetWorkerVersioningRules`.\n Fetches the worker build id versioning sets for a task queue.',
    })
    .input(
      z.object({
        namespace: z.string(),
        taskQueue: z.string(),
        maxSets: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(GetWorkerBuildIdCompatibilityResponseSchema),
  getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
      tags: ['WorkflowService'],
      description:
        'Fetches the Build ID assignment and redirect rules for a Task Queue.\n WARNING: Worker Versioning is not yet stable and the API and behavior may change incompatibly.',
    })
    .input(z.object({ namespace: z.string(), taskQueue: z.string() }))
    .output(GetWorkerVersioningRulesResponseSchema),
  getNamespacesNamespaceTaskQueuesTaskQueueName: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/task-queues/{task_queue.name}',
      tags: ['WorkflowService'],
      description:
        'DescribeTaskQueue returns the following information about the target task queue, broken down by Build ID:\n   - List of pollers\n   - Workflow Reachability status\n   - Backlog info for Workflow and/or Activity tasks',
    })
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
        reportStats: z.stringbool().exactOptional(),
        reportConfig: z.stringbool().exactOptional(),
        includeTaskQueueStatus: z.stringbool().exactOptional(),
        apiMode: z
          .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
          .exactOptional(),
        'versions.buildIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'versions.unversioned': z.stringbool().exactOptional(),
        'versions.allActive': z.stringbool().exactOptional(),
        taskQueueTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          )
          .exactOptional(),
        reportPollers: z.stringbool().exactOptional(),
        reportTaskReachability: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeTaskQueueResponseSchema),
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment Version.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
    })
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
    .output(CreateWorkerDeploymentVersionResponseSchema),
  getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    oc
      .route({
        method: 'GET',
        path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
        tags: ['WorkflowService'],
        description:
          'Describes a worker deployment version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          reportTaskQueueStats: z.stringbool().exactOptional(),
        }),
      )
      .output(DescribeWorkerDeploymentVersionResponseSchema),
  deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    oc
      .route({
        method: 'DELETE',
        path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
        tags: ['WorkflowService'],
        description:
          'Used for manual deletion of Versions. User can delete a Version only when all the\n following conditions are met:\n  - It is not the Current or Ramping Version of its Deployment.\n  - It has no active pollers (none of the task queues in the Version have pollers)\n  - It is not draining (see WorkerDeploymentVersionInfo.drainage_info). This condition\n    can be skipped by passing `skip-drainage=true`.\n Experimental. This API might significantly change or be removed in a future release.',
      })
      .input(
        z.object({
          namespace: z.string(),
          'deployment_version.deployment_name': z.string(),
          'deployment_version.build_id': z.string(),
          version: z.string().exactOptional(),
          'deploymentVersion.buildId': z.string().exactOptional(),
          'deploymentVersion.deploymentName': z.string().exactOptional(),
          skipDrainage: z.stringbool().exactOptional(),
          identity: z.string().exactOptional(),
        }),
      )
      .output(DeleteWorkerDeploymentVersionResponseSchema),
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    oc
      .route({
        method: 'POST',
        path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
        tags: ['WorkflowService'],
        description:
          'Updates the compute config attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(UpdateWorkerDeploymentVersionComputeConfigResponseSchema),
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    oc
      .route({
        method: 'POST',
        path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
        tags: ['WorkflowService'],
        description:
          'Updates the user-given metadata attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(UpdateWorkerDeploymentVersionMetadataResponseSchema),
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    oc
      .route({
        method: 'POST',
        path: '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
        tags: ['WorkflowService'],
        description:
          'Validates the compute config without attaching it to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      })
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
      .output(ValidateWorkerDeploymentVersionComputeConfigResponseSchema),
  getNamespacesNamespaceWorkerDeployments: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/worker-deployments',
      tags: ['WorkflowService'],
      description:
        'Lists all Worker Deployments that are tracked in the Namespace.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkerDeploymentsResponseSchema),
  getNamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Describes a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(z.object({ namespace: z.string(), deploymentName: z.string() }))
    .output(DescribeWorkerDeploymentResponseSchema),
  postNamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
    })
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
    .output(CreateWorkerDeploymentResponseSchema),
  deleteNamespacesNamespaceWorkerDeploymentsDeploymentName: oc
    .route({
      method: 'DELETE',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}',
      tags: ['WorkflowService'],
      description:
        'Deletes records of (an old) Deployment. A deployment can only be deleted if\n it has no Version in it.\n Experimental. This API might significantly change or be removed in a future release.',
    })
    .input(
      z.object({
        namespace: z.string(),
        deploymentName: z.string(),
        identity: z.string().exactOptional(),
      }),
    )
    .output(DeleteWorkerDeploymentResponseSchema),
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
      tags: ['WorkflowService'],
      description:
        'Set/unset the Current Version of a Worker Deployment. Automatically unsets the Ramping\n Version if it is the Version being set as Current.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentCurrentVersionResponseSchema),
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
      tags: ['WorkflowService'],
      description:
        'Set/unset the ManagerIdentity of a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentManagerResponseSchema),
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
      tags: ['WorkflowService'],
      description:
        'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage. Can be used for\n gradual ramp to unversioned workers too.\n Experimental. This API might significantly change or be removed in a future release.',
    })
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
    .output(SetWorkerDeploymentRampingVersionResponseSchema),
  getNamespacesNamespaceWorkerTaskReachability: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/worker-task-reachability',
      tags: ['WorkflowService'],
      description:
        "Deprecated. Use `DescribeTaskQueue`.\n\n Fetches task reachability to determine whether a worker may be retired.\n The request may specify task queues to query for or let the server fetch all task queues mapped to the given\n build IDs.\n\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
    })
    .input(
      z.object({
        namespace: z.string(),
        buildIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taskQueues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .output(GetWorkerTaskReachabilityResponseSchema),
  getNamespacesNamespaceWorkers: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workers',
      tags: ['WorkflowService'],
      description:
        'ListWorkers is a visibility API to list worker status information in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        includeSystemWorkers: z.stringbool().exactOptional(),
      }),
    )
    .output(ListWorkersResponseSchema),
  getNamespacesNamespaceWorkersDescribeWorkerInstanceKey: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
      tags: ['WorkflowService'],
      description: 'DescribeWorker returns information about the specified worker.',
    })
    .input(z.object({ namespace: z.string(), workerInstanceKey: z.string() }))
    .output(DescribeWorkerResponseSchema),
  postNamespacesNamespaceWorkersFetchConfig: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workers/fetch-config',
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
    })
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
    .output(FetchWorkerConfigResponseSchema),
  postNamespacesNamespaceWorkersHeartbeat: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workers/heartbeat',
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
    })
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
    .output(RecordWorkerHeartbeatResponseSchema),
  postNamespacesNamespaceWorkersUpdateConfig: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workers/update-config',
      tags: ['WorkflowService'],
      description:
        'UpdateWorkerConfig updates the worker configuration of one or more workers.\n Can be used to partially update the worker configuration.\n Can be used to update the configuration of multiple workers.',
    })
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
    .output(UpdateWorkerConfigResponseSchema),
  getNamespacesNamespaceWorkflowCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-count',
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
    })
    .input(z.object({ namespace: z.string(), query: z.string().exactOptional() }))
    .output(CountWorkflowExecutionsResponseSchema),
  getNamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
    })
    .input(z.object({ namespace: z.string(), nextPageToken: z.string().exactOptional() }))
    .output(ListWorkflowRulesResponseSchema),
  postNamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description:
        'Create a new workflow rule. The rules are used to control the workflow execution.\n The rule will be applied to all running and new workflows in the namespace.\n If the rule with such ID already exist this call will fail\n Note: the rules are part of namespace configuration and will be stored in the namespace config.\n Namespace config is eventually consistent.',
    })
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
    .output(CreateWorkflowRuleResponseSchema),
  getNamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
    })
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DescribeWorkflowRuleResponseSchema),
  deleteNamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
    })
    .input(z.object({ namespace: z.string(), ruleId: z.string() }))
    .output(DeleteWorkflowRuleResponseSchema),
  getNamespacesNamespaceWorkflows: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflows',
      tags: ['WorkflowService'],
      description:
        'ListWorkflowExecutions is a visibility API to list workflow executions in a specific namespace.',
    })
    .input(
      z.object({
        namespace: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema),
  getNamespacesNamespaceWorkflowsExecutionWorkflowId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflows/{execution.workflow_id}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowExecution returns information about the specified workflow execution.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
      }),
    )
    .output(DescribeWorkflowExecutionResponseSchema),
  getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistory returns the history of specified workflow execution. Fails with\n `NotFound` if the specified workflow execution is unknown to the service.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        waitNewEvent: z.stringbool().exactOptional(),
        historyEventFilterType: z
          .enum([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ])
          .exactOptional(),
        skipArchival: z.stringbool().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryResponseSchema),
  getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistoryReverse returns the history of specified workflow execution in reverse\n order (starting from last event). Fails with`NotFound` if the specified workflow execution is\n unknown to the service.',
    })
    .input(
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    )
    .output(GetWorkflowExecutionHistoryReverseResponseSchema),
  postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
      tags: ['WorkflowService'],
      description: 'QueryWorkflow requests a query be executed for a specified workflow execution.',
    })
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
    .output(QueryWorkflowResponseSchema),
  postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
      tags: ['WorkflowService'],
      description:
        'TriggerWorkflowRule allows to:\n  * trigger existing rule for a specific workflow execution;\n  * trigger rule for a specific workflow execution without creating a rule;\n This is useful for one-off operations.',
    })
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
    .output(TriggerWorkflowRuleResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}',
      tags: ['WorkflowService'],
      description:
        'StartWorkflowExecution starts a new workflow execution.\n\n It will create the execution with a `WORKFLOW_EXECUTION_STARTED` event in its history and\n also schedule the first workflow task. Returns `WorkflowExecutionAlreadyStarted`, if an\n instance already exists with same workflow id.',
    })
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
    .output(StartWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCompletedByIdResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskFailedByIdResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RecordActivityTaskHeartbeatByIdResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(PauseActivityExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
    })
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
    .output(ResetActivityExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
    })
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
    .output(RespondActivityTaskCanceledByIdResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
    })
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
    .output(UnpauseActivityExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
    })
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
    .output(UpdateActivityExecutionOptionsResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdPause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/pause',
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n PauseWorkflowExecution pauses the workflow execution specified in the request. Pausing a workflow execution results in\n - The workflow execution status changes to `PAUSED` and a new WORKFLOW_EXECUTION_PAUSED event is added to the history\n - No new workflow tasks or activity tasks are dispatched.\n   - Any workflow task currently executing on the worker will be allowed to complete.\n   - Any activity task currently executing will be paused.\n - All server-side events will continue to be processed by the server.\n - Queries & Updates on a paused workflow will be rejected.',
    })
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
    .output(PauseWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
      tags: ['WorkflowService'],
      description:
        'SignalWithStartWorkflowExecution is used to ensure a signal is sent to a workflow, even if\n it isn\'t yet started.\n\n If the workflow is running, a `WORKFLOW_EXECUTION_SIGNALED` event is recorded in the history\n and a workflow task is generated.\n\n If the workflow is not running or not found, then the workflow is created with\n `WORKFLOW_EXECUTION_STARTED` and `WORKFLOW_EXECUTION_SIGNALED` events in its history, and a\n workflow task is generated.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "With" is used to indicate combined operation. --)',
    })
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
    .output(SignalWithStartWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowIdUnpause: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflowId}/unpause',
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n UnpauseWorkflowExecution unpauses a previously paused workflow execution specified in the request.\n Unpausing a workflow execution results in\n - The workflow execution status changes to `RUNNING` and a new WORKFLOW_EXECUTION_UNPAUSED event is added to the history\n - Workflow tasks and activity tasks are resumed.',
    })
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
    .output(UnpauseWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
      tags: ['WorkflowService'],
      description:
        "RequestCancelWorkflowExecution is called by workers when they want to request cancellation of\n a workflow execution.\n\n This results in a new `WORKFLOW_EXECUTION_CANCEL_REQUESTED` event being written to the\n workflow history and a new workflow task created for the workflow. It returns success if the requested\n workflow is already closed. It fails with 'NotFound' if the requested workflow doesn't exist.",
    })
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
    .output(RequestCancelWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
      tags: ['WorkflowService'],
      description:
        'ResetWorkflowExecution will reset an existing workflow execution to a specified\n `WORKFLOW_TASK_COMPLETED` event (exclusive). It will immediately terminate the current\n execution instance. "Exclusive" means the identified completed event itself is not replayed\n in the reset history; the preceding `WORKFLOW_TASK_STARTED` event remains and will be marked as failed\n immediately, and a new workflow task will be scheduled to retry it.',
    })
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
    .output(ResetWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
      tags: ['WorkflowService'],
      description:
        'SignalWorkflowExecution is used to send a signal to a running workflow execution.\n\n This results in a `WORKFLOW_EXECUTION_SIGNALED` event recorded in the history and a workflow\n task being created for the execution.',
    })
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
    .output(SignalWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
      tags: ['WorkflowService'],
      description:
        'TerminateWorkflowExecution terminates an existing workflow execution by recording a\n `WORKFLOW_EXECUTION_TERMINATED` event in the history and immediately terminating the\n execution instance.',
    })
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
    .output(TerminateWorkflowExecutionResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
      tags: ['WorkflowService'],
      description:
        'UpdateWorkflowExecutionOptions partially updates the WorkflowExecutionOptions of an existing workflow execution.',
    })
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
    .output(UpdateWorkflowExecutionOptionsResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
      tags: ['WorkflowService'],
      description: 'Invokes the specified Update function on user Workflow code.',
    })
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
    .output(UpdateWorkflowExecutionResponseSchema),
  getSystemInfo: oc
    .route({
      method: 'GET',
      path: '/system-info',
      tags: ['WorkflowService'],
      description: 'GetSystemInfo returns information about the system.',
    })
    .output(GetSystemInfoResponseSchema),
}
