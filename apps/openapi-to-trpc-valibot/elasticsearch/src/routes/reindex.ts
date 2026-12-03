import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const reindexRouter = t.router({
  postReindexTaskIdCancel: t.procedure
    .input(
      v.object({ task_id: TypesTaskIdSchema, wait_for_completion: v.optional(v.boolean(), true) }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindexTaskId: t.procedure
    .input(
      v.object({
        task_id: TypesTaskIdSchema,
        wait_for_completion: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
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
        cancelled: v.pipe(
          v.boolean(),
          v.description('Whether the reindex task has been cancelled.'),
        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindex: t.procedure
    .input(v.object({ detailed: v.optional(v.boolean(), false) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindex: t.procedure
    .input(
      v.object({
        refresh: v.optional(v.boolean(), false),
        requests_per_second: v.optional(v.number(), -1),
        scroll: v.optional(TypesDurationSchema, '5m'),
        slices: v.optional(TypesSlicesSchema, '1'),
        max_docs: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        wait_for_completion: v.optional(v.boolean(), true),
        require_alias: v.optional(v.boolean(), false),
        conflicts: v.pipe(
          v.optional(TypesConflictsSchema, 'abort'),
          v.description('Indicates whether to continue reindexing even when there are conflicts.'),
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
        source: v.pipe(
          GlobalReindexSourceSchema,
          v.description('The source you are copying from.'),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      v.object({
        task_id: TypesIdSchema,
        requests_per_second: v.number(),
        group_by: v.optional(TasksTypesGroupBySchema, 'nodes'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
