import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GlobalReindexDestinationSchema,
  GlobalReindexRethrottleReindexNodeSchema,
  GlobalReindexRethrottleReindexTasksSchema,
  GlobalReindexSourceSchema,
  TasksTypesGroupBySchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesConflictsSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesDurationValueUnitNanosSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesReindexStatusSchema,
  TypesReindexTaskInfoSchema,
  TypesReindexTaskResultSchema,
  TypesRetriesSchema,
  TypesScriptSchema,
  TypesSlicesSchema,
  TypesTaskFailureSchema,
  TypesTaskIdSchema,
  TypesWaitForActiveShardsSchema,
} from '../components'

export const postReindexTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/_reindex/{task_id}/_cancel',
    tags: ['reindex'],
    summary: 'Cancel an ongoing reindex task',
    description:
      'If `wait_for_completion` is `true` (the default), the response contains the final task state after cancellation.\nIf `wait_for_completion` is `false`, the response contains only `acknowledged: true`.\n\nThis API follows reindex tasks across node-shutdown relocations, so callers can\nkeep using the original task ID throughout the lifetime of the operation.\nReturned task IDs and timings reflect the original task, not its relocated successor.\nRelocated task IDs are also supported. They are followed transparently and return the task ID and timings of the original task.\n\nWhen the task ID cannot be cancelled (unknown ID, non-reindex task, sliced child, finished task, or node left with no stored result), the API returns the following response with a 404 status code:\n```\n{\n  "error": {\n    "type": "resource_not_found_exception",\n    "reason": "reindex task [r1A2WoRbTwKZ516z6NEs5A:36619] either not found or completed"\n  },\n  "status": 404\n}\n```\n\nDuring a brief handoff window of a node-shutdown relocation, you may receive the response below with a 503 status code.\nRetry with the same task ID; the retry follows the relocated task transparently.\n```\n{\n  "error": {\n    "type": "status_exception",\n    "reason": "cannot cancel task [36619] because it is being relocated"\n  },\n  "status": 503\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
  })
  .input(
    v.object({
      task_id: TypesTaskIdSchema,
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        acknowledged: v.pipe(
          v.boolean(),
          v.description('Present and `true` when `wait_for_completion=false`.'),
        ),
        completed: v.pipe(
          v.boolean(),
          v.description(
            'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
          ),
        ),
        id: v.pipe(
          TypesTaskIdSchema,
          v.description(
            'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations. Present when `wait_for_completion=true`.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('A sanitized description of the reindex operation.'),
        ),
        start_time_in_millis: v.pipe(
          TypesEpochTimeUnitMillisSchema,
          v.description(
            'The time at which the reindex task started, in milliseconds since the Unix epoch.',
          ),
        ),
        start_time: v.pipe(
          v.string(),
          v.description(
            'The time at which the reindex task started, as an ISO 8601 formatted string.',
          ),
        ),
        running_time: v.pipe(
          TypesDurationSchema,
          v.description(
            'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
          ),
        ),
        running_time_in_nanos: v.pipe(
          TypesDurationValueUnitNanosSchema,
          v.description('The elapsed running time of the reindex task, in nanoseconds.'),
        ),
        cancelled: v.pipe(
          v.boolean(),
          v.description('Whether the reindex task has been cancelled.'),
        ),
        status: v.pipe(
          TypesReindexStatusSchema,
          v.description('The status of the reindex operation at the time of cancellation.'),
        ),
        error: v.pipe(
          TypesErrorCauseSchema,
          v.description('The error that caused the reindex task to fail, if any.'),
        ),
        response: v.pipe(
          TypesReindexTaskResultSchema,
          v.description(
            'The final result of the reindex operation, if it completed before being cancelled.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReindexTaskId = os
  .route({
    method: 'GET',
    path: '/_reindex/{task_id}',
    tags: ['reindex'],
    summary: 'Get the status and progress of a specific reindex task',
    description:
      'This API follows reindex tasks across node-shutdown relocations, so callers can\nkeep using the original task ID throughout the lifetime of the operation.\nReturned task IDs and timings reflect the original task, not its relocated successor.\nRelocated task IDs are also supported. They are followed transparently and return the task ID and timings of the original task.\n\nWhen the task ID cannot be resolved, the API returns the response below with a 404 status code.\nThis response is used whether the ID is unknown, refers to a non-reindex task, refers to a sliced child subtask, or refers to a task whose node left the cluster with no stored result (e.g. a non-graceful shutdown).\n```\n{\n  "error": {\n    "type": "resource_not_found_exception",\n    "reason": "Reindex operation [r1A2WoRbTwKZ516z6NEs5A:36619] not found"\n  },\n  "status": 404\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_reindex`,`manage_reindex`\n',
  })
  .input(
    v.object({
      task_id: TypesTaskIdSchema,
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      completed: v.pipe(v.boolean(), v.description('Whether the reindex task has completed.')),
      id: v.pipe(
        TypesTaskIdSchema,
        v.description(
          'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
          ),
        ),
      ),
      start_time_in_millis: v.pipe(
        TypesEpochTimeUnitMillisSchema,
        v.description(
          'The time at which the reindex task started, in milliseconds since the Unix epoch.',
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
          ),
        ),
      ),
      running_time: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
          ),
        ),
      ),
      running_time_in_nanos: v.pipe(
        TypesDurationValueUnitNanosSchema,
        v.description('The elapsed running time of the reindex task, in nanoseconds.'),
      ),
      cancelled: v.pipe(v.boolean(), v.description('Whether the reindex task has been cancelled.')),
      status: v.optional(
        v.pipe(
          TypesReindexStatusSchema,
          v.description('The current progress of the reindex operation.'),
        ),
      ),
      error: v.optional(
        v.pipe(
          TypesErrorCauseSchema,
          v.description('The error that caused the reindex task to fail, if any.'),
        ),
      ),
      response: v.optional(
        v.pipe(
          TypesReindexTaskResultSchema,
          v.description(
            'The final result of the completed reindex operation, if the task has finished successfully.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReindex = os
  .route({
    method: 'GET',
    path: '/_reindex',
    tags: ['reindex'],
    summary: 'Get information about all currently running reindex tasks',
    description:
      'Reindex tasks that are mid-relocation between nodes are reported once,\nunder their original task ID, so callers do not see duplicates across the relocation chain.\n\nIf the API returns a HTTP status of `200 OK`, but `node_failures` or `task_failures` are non-empty in the body, the listing is not a complete authoritative listing and may be missing tasks.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_reindex`,`manage_reindex`\n',
  })
  .input(
    v.object({
      detailed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({
      reindex: v.pipe(
        v.array(TypesReindexTaskInfoSchema),
        v.description('The list of currently running reindex tasks.'),
      ),
      task_failures: v.optional(
        v.pipe(
          v.array(TypesTaskFailureSchema),
          v.description(
            'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
          ),
        ),
      ),
      node_failures: v.optional(
        v.pipe(
          v.array(TypesErrorCauseSchema),
          v.description(
            'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReindex = os
  .route({
    method: 'POST',
    path: '/_reindex',
    tags: ['document'],
    summary: 'Reindex documents',
    description:
      "Copy documents from a source to a destination.\nYou can copy all documents to the destination index or reindex a subset of the documents.\nThe source can be any existing index, alias, or data stream.\nThe destination must differ from the source.\nFor example, you cannot reindex a data stream into itself.\n\nIMPORTANT: Reindex requires `_source` to be enabled for all documents in the source.\nThe destination should be configured as wanted before calling the reindex API.\nReindex does not copy the settings from the source or its associated template.\nMappings, shard counts, and replicas, for example, must be configured ahead of time.\n\nIf the Elasticsearch security features are enabled, you must have the following security privileges:\n\n* The `read` index privilege for the source data stream, index, or alias.\n* The `write` index privilege for the destination data stream, index, or index alias.\n* To automatically create a data stream or index with a reindex API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege for the destination data stream, index, or alias.\n* If reindexing from a remote cluster, the `source.remote.user` must have the `monitor` cluster privilege and the `read` index privilege for the source data stream, index, or alias.\n\nIf reindexing from a remote cluster into a cluster using Elastic Stack, you must explicitly allow the remote host using the `reindex.remote.whitelist` node setting on the destination cluster.\nIf reindexing from a remote cluster into an Elastic Cloud Serverless project, only remote hosts from [Elastic Cloud Hosted and Elastic Cloud Serverless](https://cloud.elastic.co/registration?page=docs&placement=docs-body) are allowed.\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nThe `dest` element can be configured like the index API to control optimistic concurrency control.\nOmitting `version_type` or setting it to `internal` causes Elasticsearch to blindly dump documents into the destination, overwriting any that happen to have the same ID.\n\nSetting `version_type` to `external` causes Elasticsearch to preserve the `version` from the source, create any documents that are missing, and update any documents that have an older version in the destination than they do in the source.\n\nSetting `op_type` to `create` causes the reindex API to create only missing documents in the destination.\nAll existing documents will cause a version conflict.\n\nIMPORTANT: Because data streams are append-only, any reindex request to a destination data stream must have an `op_type` of `create`.\nA reindex can only add new documents to a destination data stream.\nIt cannot update existing documents in a destination data stream.\n\nBy default, version conflicts abort the reindex process.\nTo continue reindexing if there are conflicts, set the `conflicts` request body property to `proceed`.\nIn this case, the response includes a count of the version conflicts that were encountered.\nNote that the handling of other error types is unaffected by the `conflicts` property.\nAdditionally, if you opt to count version conflicts, the operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.\n\nIt's recommended to reindex on indices with a green status. Reindexing can fail when a node shuts down or crashes.\n* When requested with `wait_for_completion=true` (default), the request fails if the node shuts down.\n* When requested with `wait_for_completion=false`, a task id is returned, for use with the task management APIs. The task may disappear or fail if the node shuts down.\nWhen retrying a failed reindex operation, it might be necessary to set `conflicts=proceed` or to first delete the partial destination index.\nAdditionally, dry runs, checking disk space, and fetching index recovery information can help address the root cause.\n\nRefer to the linked documentation for examples of how to reindex documents.\n\n## Required authorization\n\n* Index privileges: `read`,`write`\n",
  })
  .input(
    v.object({
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      requests_per_second: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      scroll: v.optional(v.optional(TypesDurationSchema, '5m')),
      slices: v.optional(v.optional(TypesSlicesSchema, '1')),
      max_docs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      conflicts: v.optional(
        v.pipe(
          v.optional(TypesConflictsSchema, 'abort'),
          v.description('Indicates whether to continue reindexing even when there are conflicts.'),
        ),
      ),
      dest: v.pipe(
        GlobalReindexDestinationSchema,
        v.description('The destination you are copying to.'),
      ),
      script: v.optional(
        v.pipe(
          TypesScriptSchema,
          v.description(
            'The script to run to update the document source or metadata when reindexing.',
          ),
        ),
      ),
      source: v.pipe(GlobalReindexSourceSchema, v.description('The source you are copying from.')),
    }),
  )
  .output(
    v.partial(
      v.object({
        batches: v.pipe(
          v.number(),
          v.description('The number of scroll responses that were pulled back by the reindex.'),
        ),
        created: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully created.'),
        ),
        deleted: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully deleted.'),
        ),
        failures: v.pipe(
          v.array(TypesBulkByPaginatedSearchFailureSchema),
          v.description(
            'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
          ),
        ),
        noops: v.pipe(
          v.number(),
          v.description(
            'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
          ),
        ),
        retries: v.pipe(
          TypesRetriesSchema,
          v.description('The number of retries attempted by reindex.'),
        ),
        requests_per_second: v.pipe(
          v.number(),
          v.description('The number of requests per second effectively run during the reindex.'),
        ),
        slice_id: v.number(),
        slices: v.pipe(
          v.array(TypesReindexStatusSchema),
          v.description('Status of each slice if the reindex was sliced'),
        ),
        task: TypesTaskIdSchema,
        throttled_millis: v.pipe(
          TypesEpochTimeUnitMillisSchema,
          v.description(
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
          ),
        ),
        throttled_until_millis: v.pipe(
          TypesEpochTimeUnitMillisSchema,
          v.description(
            'This field should always be equal to zero in a reindex response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) that a throttled request will be run again in order to conform to `requests_per_second`.',
          ),
        ),
        timed_out: v.pipe(
          v.boolean(),
          v.description(
            'If any of the requests that ran during the reindex timed out, it is `true`.',
          ),
        ),
        took: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description('The total milliseconds the entire operation took.'),
        ),
        total: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully processed.'),
        ),
        updated: v.pipe(
          v.number(),
          v.description(
            'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
          ),
        ),
        version_conflicts: v.pipe(
          v.number(),
          v.description('The number of version conflicts that occurred.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReindexTaskIdRethrottle = os
  .route({
    method: 'POST',
    path: '/_reindex/{task_id}/_rethrottle',
    tags: ['document'],
    summary: 'Throttle a reindex operation',
    description:
      'Change the maximum number of documents to index per second for a particular reindex operation.\nFor example, to unthrottle to unlimited documents per second:\n\n```\nPOST _reindex/r1A2WoRbTwKZ516z6NEs5A:36619/_rethrottle?requests_per_second=-1\n```\n\nRethrottling that speeds up the query takes effect immediately.\nRethrottling that slows down the query will take effect after completing the current batch of documents.\nThis behavior prevents scroll timeouts.\n\nThis API follows reindex tasks across node-shutdown relocations, so callers can keep using\nthe original task ID throughout the lifetime of the operation.\nThe relocated task ID is also accepted and is followed transparently.\nIn either case, returned task IDs and timings reflect the original task, not its relocated successor.\n\nThe rethrottle may not have been applied to any tasks if either `node_failures` or `task_failures` are non-empty, or if the response contains\nno successfully rethrottled tasks — that is, no entries under `nodes` (returned with the default\n`group_by=nodes` in stack) or under `tasks` (returned in serverless, or in stack with\n`group_by=none` or `group_by=parents`).\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
  })
  .input(
    v.object({
      task_id: TypesIdSchema,
      requests_per_second: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      group_by: v.optional(v.optional(TasksTypesGroupBySchema, 'nodes')),
    }),
  )
  .output(
    v.partial(
      v.object({
        node_failures: v.pipe(
          v.array(TypesErrorCauseSchema),
          v.description(
            'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
          ),
        ),
        task_failures: v.pipe(
          v.array(TypesTaskFailureSchema),
          v.description(
            'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
          ),
        ),
        nodes: v.pipe(
          v.record(v.string(), GlobalReindexRethrottleReindexNodeSchema),
          v.description(
            'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
          ),
        ),
        tasks: v.pipe(
          GlobalReindexRethrottleReindexTasksSchema,
          v.description(
            'The tasks that were successfully rethrottled.\nAlways returned in serverless.\nReturned with `group_by=none` or `group_by=parents` in stack.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
