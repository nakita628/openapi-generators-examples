import { oc } from '@orpc/contract'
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
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        'namespaceFilter.includeDeleted': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        id: v.optional(v.string()),
        weakConsistency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeOutcome: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        longPollToken: v.optional(v.string()),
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
      v.object({ namespace: v.string(), activityId: v.string(), runId: v.optional(v.string()) }),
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
    .output(RespondActivityTaskCompletedResponseSchema),
  getApiV1NamespacesNamespaceActivityCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/activity-count',
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), jobId: v.string() }))
    .output(DescribeBatchOperationResponseSchema),
  postApiV1NamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
    })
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
    .output(StartBatchOperationResponseSchema),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/batch-operations/{jobId}/stop',
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
    })
    .input(
      v.object({
        namespace: v.string(),
        jobId: v.string(),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to stop a batch operation'))),
        identity: v.optional(v.pipe(v.string(), v.description('Identity of the operator'))),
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
    .output(SetCurrentDeploymentResponseSchema),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/current-deployment/{seriesName}',
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
    })
    .input(v.object({ namespace: v.string(), seriesName: v.string() }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        seriesName: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
        'deployment.seriesName': v.optional(v.string()),
        'deployment.buildId': v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
        'deployment.seriesName': v.optional(v.string()),
        'deployment.buildId': v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeOutcome: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        longPollToken: v.optional(v.string()),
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
    .output(TerminateNexusOperationExecutionResponseSchema),
  getApiV1NamespacesNamespaceScheduleCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedule-count',
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountSchedulesResponseSchema),
  getApiV1NamespacesNamespaceSchedules: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/schedules',
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
    })
    .input(
      v.object({
        namespace: v.string(),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), scheduleId: v.string() }))
    .output(DescribeScheduleResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
    })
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
    .output(CreateScheduleResponseSchema),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
    })
    .input(
      v.object({ namespace: v.string(), scheduleId: v.string(), identity: v.optional(v.string()) }),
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
    .output(ListScheduleMatchingTimesResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/patch',
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
    })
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
    .output(PatchScheduleResponseSchema),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/update',
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
    })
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
    .output(UpdateScheduleResponseSchema),
  getApiV1NamespacesNamespaceSearchAttributes: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/search-attributes',
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
    })
    .input(v.object({ namespace: v.string() }))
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
      v.object({
        namespace: v.string(),
        taskQueue: v.string(),
        maxSets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
    .input(v.object({ namespace: v.string(), taskQueue: v.string() }))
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
        reportStats: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reportConfig: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeTaskQueueStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        apiMode: v.optional(
          v.picklist(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED']),
        ),
        'versions.buildIds': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'versions.unversioned': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'versions.allActive': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        taskQueueTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          ),
        ),
        reportPollers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reportTaskReachability: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          reportTaskQueueStats: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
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
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          skipDrainage: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          identity: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), deploymentName: v.string() }))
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
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        identity: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        buildIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        taskQueues: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        includeSystemWorkers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ namespace: v.string(), workerInstanceKey: v.string() }))
    .output(DescribeWorkerResponseSchema),
  postApiV1NamespacesNamespaceWorkersFetchConfig: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workers/fetch-config',
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
    })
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
    .output(FetchWorkerConfigResponseSchema),
  postApiV1NamespacesNamespaceWorkersHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workers/heartbeat',
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
    })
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
    .output(UpdateWorkerConfigResponseSchema),
  getApiV1NamespacesNamespaceWorkflowCount: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-count',
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountWorkflowExecutionsResponseSchema),
  getApiV1NamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
    })
    .input(v.object({ namespace: v.string(), nextPageToken: v.optional(v.string()) }))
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
    .output(CreateWorkflowRuleResponseSchema),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
    })
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
    .output(DescribeWorkflowRuleResponseSchema),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
    })
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        waitNewEvent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        historyEventFilterType: v.optional(
          v.picklist([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ]),
        ),
        skipArchival: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .output(UpdateWorkflowExecutionOptionsResponseSchema),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName: oc
    .route({
      method: 'POST',
      path: '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
      tags: ['WorkflowService'],
      description: 'Invokes the specified Update function on user Workflow code.',
    })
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
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        name: v.optional(v.string()),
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
    .input(v.object({ id: v.string() }))
    .output(GetNexusEndpointResponseSchema),
  deleteApiV1NexusEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
    })
    .input(v.object({ id: v.string(), version: v.optional(v.string()) }))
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
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        'namespaceFilter.includeDeleted': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        id: v.optional(v.string()),
        weakConsistency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ namespace: v.string() }))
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
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        name: v.optional(v.string()),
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
    .input(v.object({ id: v.string() }))
    .output(GetNexusEndpointResponseSchema),
  deleteClusterNexusEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/cluster/nexus/endpoints/{id}',
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
    })
    .input(v.object({ id: v.string(), version: v.optional(v.string()) }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        activityId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeOutcome: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        longPollToken: v.optional(v.string()),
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
      v.object({ namespace: v.string(), activityId: v.string(), runId: v.optional(v.string()) }),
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
    .output(RespondActivityTaskCompletedResponseSchema),
  getNamespacesNamespaceActivityCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/activity-count',
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), jobId: v.string() }))
    .output(DescribeBatchOperationResponseSchema),
  postNamespacesNamespaceBatchOperationsJobId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/batch-operations/{jobId}',
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
    })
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
    .output(StartBatchOperationResponseSchema),
  postNamespacesNamespaceBatchOperationsJobIdStop: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/batch-operations/{jobId}/stop',
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
    })
    .input(
      v.object({
        namespace: v.string(),
        jobId: v.string(),
        reason: v.optional(v.pipe(v.string(), v.description('Reason to stop a batch operation'))),
        identity: v.optional(v.pipe(v.string(), v.description('Identity of the operator'))),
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
    .output(SetCurrentDeploymentResponseSchema),
  getNamespacesNamespaceCurrentDeploymentSeriesName: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/current-deployment/{seriesName}',
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
    })
    .input(v.object({ namespace: v.string(), seriesName: v.string() }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        seriesName: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
        'deployment.seriesName': v.optional(v.string()),
        'deployment.buildId': v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
        'deployment.seriesName': v.optional(v.string()),
        'deployment.buildId': v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        operationId: v.string(),
        runId: v.optional(v.string()),
        includeInput: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeOutcome: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        longPollToken: v.optional(v.string()),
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
    .output(TerminateNexusOperationExecutionResponseSchema),
  getNamespacesNamespaceScheduleCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedule-count',
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountSchedulesResponseSchema),
  getNamespacesNamespaceSchedules: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/schedules',
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
    })
    .input(
      v.object({
        namespace: v.string(),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), scheduleId: v.string() }))
    .output(DescribeScheduleResponseSchema),
  postNamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
    })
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
    .output(CreateScheduleResponseSchema),
  deleteNamespacesNamespaceSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/namespaces/{namespace}/schedules/{scheduleId}',
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
    })
    .input(
      v.object({ namespace: v.string(), scheduleId: v.string(), identity: v.optional(v.string()) }),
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
    .output(ListScheduleMatchingTimesResponseSchema),
  postNamespacesNamespaceSchedulesScheduleIdPatch: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}/patch',
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
    })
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
    .output(PatchScheduleResponseSchema),
  postNamespacesNamespaceSchedulesScheduleIdUpdate: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/schedules/{scheduleId}/update',
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
    })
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
      v.object({
        namespace: v.string(),
        taskQueue: v.string(),
        maxSets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
    .input(v.object({ namespace: v.string(), taskQueue: v.string() }))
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
        reportStats: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reportConfig: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeTaskQueueStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        apiMode: v.optional(
          v.picklist(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED']),
        ),
        'versions.buildIds': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'versions.unversioned': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'versions.allActive': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        taskQueueTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          ),
        ),
        reportPollers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reportTaskReachability: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          reportTaskQueueStats: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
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
        v.object({
          namespace: v.string(),
          'deployment_version.deployment_name': v.string(),
          'deployment_version.build_id': v.string(),
          version: v.optional(v.string()),
          'deploymentVersion.buildId': v.optional(v.string()),
          'deploymentVersion.deploymentName': v.optional(v.string()),
          skipDrainage: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          identity: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .input(v.object({ namespace: v.string(), deploymentName: v.string() }))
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
      v.object({
        namespace: v.string(),
        deploymentName: v.string(),
        identity: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        buildIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        taskQueues: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        includeSystemWorkers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ namespace: v.string(), workerInstanceKey: v.string() }))
    .output(DescribeWorkerResponseSchema),
  postNamespacesNamespaceWorkersFetchConfig: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workers/fetch-config',
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
    })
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
    .output(FetchWorkerConfigResponseSchema),
  postNamespacesNamespaceWorkersHeartbeat: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workers/heartbeat',
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
    })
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
    .output(UpdateWorkerConfigResponseSchema),
  getNamespacesNamespaceWorkflowCount: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-count',
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
    })
    .input(v.object({ namespace: v.string(), query: v.optional(v.string()) }))
    .output(CountWorkflowExecutionsResponseSchema),
  getNamespacesNamespaceWorkflowRules: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-rules',
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
    })
    .input(v.object({ namespace: v.string(), nextPageToken: v.optional(v.string()) }))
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
    .output(CreateWorkflowRuleResponseSchema),
  getNamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
    })
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
    .output(DescribeWorkflowRuleResponseSchema),
  deleteNamespacesNamespaceWorkflowRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/namespaces/{namespace}/workflow-rules/{ruleId}',
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
    })
    .input(v.object({ namespace: v.string(), ruleId: v.string() }))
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
      v.object({
        namespace: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
        waitNewEvent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        historyEventFilterType: v.optional(
          v.picklist([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ]),
        ),
        skipArchival: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'execution.workflowId': v.optional(v.string()),
        'execution.runId': v.optional(v.string()),
        maximumPageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nextPageToken: v.optional(v.string()),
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
    .output(UpdateWorkflowExecutionOptionsResponseSchema),
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName: oc
    .route({
      method: 'POST',
      path: '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
      tags: ['WorkflowService'],
      description: 'Invokes the specified Update function on user Workflow code.',
    })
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
