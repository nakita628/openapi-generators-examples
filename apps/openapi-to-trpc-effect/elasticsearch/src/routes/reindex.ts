import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: TypesTaskIdSchema,
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Present and `true` when `wait_for_completion=false`.',
            }),
          ),
          completed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
            }),
          ),
          id: Schema.optionalKey(
            TypesTaskIdSchema.annotate({
              description:
                'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations. Present when `wait_for_completion=true`.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A sanitized description of the reindex operation.',
            }),
          ),
          start_time_in_millis: Schema.optionalKey(
            TypesEpochTimeUnitMillisSchema.annotate({
              description:
                'The time at which the reindex task started, in milliseconds since the Unix epoch.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time at which the reindex task started, as an ISO 8601 formatted string.',
            }),
          ),
          running_time: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
            }),
          ),
          running_time_in_nanos: Schema.optionalKey(
            TypesDurationValueUnitNanosSchema.annotate({
              description: 'The elapsed running time of the reindex task, in nanoseconds.',
            }),
          ),
          cancelled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the reindex task has been cancelled.',
            }),
          ),
          status: Schema.optionalKey(
            TypesReindexStatusSchema.annotate({
              description: 'The status of the reindex operation at the time of cancellation.',
            }),
          ),
          error: Schema.optionalKey(
            TypesErrorCauseSchema.annotate({
              description: 'The error that caused the reindex task to fail, if any.',
            }),
          ),
          response: Schema.optionalKey(
            TypesReindexTaskResultSchema.annotate({
              description:
                'The final result of the reindex operation, if it completed before being cancelled.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindexTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: TypesTaskIdSchema,
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed: Schema.Boolean.annotate({
            description: 'Whether the reindex task has completed.',
          }),
          id: TypesTaskIdSchema.annotate({
            description:
              'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
            }),
          ),
          start_time_in_millis: TypesEpochTimeUnitMillisSchema.annotate({
            description:
              'The time at which the reindex task started, in milliseconds since the Unix epoch.',
          }),
          start_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
            }),
          ),
          running_time: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
            }),
          ),
          running_time_in_nanos: TypesDurationValueUnitNanosSchema.annotate({
            description: 'The elapsed running time of the reindex task, in nanoseconds.',
          }),
          cancelled: Schema.Boolean.annotate({
            description: 'Whether the reindex task has been cancelled.',
          }),
          status: Schema.optionalKey(
            TypesReindexStatusSchema.annotate({
              description: 'The current progress of the reindex operation.',
            }),
          ),
          error: Schema.optionalKey(
            TypesErrorCauseSchema.annotate({
              description: 'The error that caused the reindex task to fail, if any.',
            }),
          ),
          response: Schema.optionalKey(
            TypesReindexTaskResultSchema.annotate({
              description:
                'The final result of the completed reindex operation, if the task has finished successfully.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reindex: Schema.Array(TypesReindexTaskInfoSchema).annotate({
            description: 'The list of currently running reindex tasks.',
          }),
          task_failures: Schema.optionalKey(
            Schema.Array(TypesTaskFailureSchema).annotate({
              description:
                'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
            }),
          ),
          node_failures: Schema.optionalKey(
            Schema.Array(TypesErrorCauseSchema).annotate({
              description:
                'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          requests_per_second: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5m'))),
          slices: TypesSlicesSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          max_docs: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          conflicts: TypesConflictsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('abort')),
          ).annotate({
            description: 'Indicates whether to continue reindexing even when there are conflicts.',
          }),
          dest: GlobalReindexDestinationSchema.annotate({
            description: 'The destination you are copying to.',
          }),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({
              description:
                'The script to run to update the document source or metadata when reindexing.',
            }),
          ),
          source: GlobalReindexSourceSchema.annotate({
            description: 'The source you are copying from.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batches: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of scroll responses that were pulled back by the reindex.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully created.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully deleted.',
            }),
          ),
          failures: Schema.optionalKey(
            Schema.Array(TypesBulkByPaginatedSearchFailureSchema).annotate({
              description:
                'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
            }),
          ),
          noops: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
            }),
          ),
          retries: Schema.optionalKey(
            TypesRetriesSchema.annotate({
              description: 'The number of retries attempted by reindex.',
            }),
          ),
          requests_per_second: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of requests per second effectively run during the reindex.',
            }),
          ),
          slice_id: Schema.optionalKey(Schema.Number),
          slices: Schema.optionalKey(
            Schema.Array(TypesReindexStatusSchema).annotate({
              description: 'Status of each slice if the reindex was sliced',
            }),
          ),
          task: Schema.optionalKey(TypesTaskIdSchema),
          throttled_millis: Schema.optionalKey(
            TypesEpochTimeUnitMillisSchema.annotate({
              description:
                'The number of milliseconds the request slept to conform to `requests_per_second`.',
            }),
          ),
          throttled_until_millis: Schema.optionalKey(
            TypesEpochTimeUnitMillisSchema.annotate({
              description:
                'This field should always be equal to zero in a reindex response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) that a throttled request will be run again in order to conform to `requests_per_second`.',
            }),
          ),
          timed_out: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If any of the requests that ran during the reindex timed out, it is `true`.',
            }),
          ),
          took: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description: 'The total milliseconds the entire operation took.',
            }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully processed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
            }),
          ),
          version_conflicts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of version conflicts that occurred.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: TypesIdSchema,
          requests_per_second: Schema.Number,
          group_by: TasksTypesGroupBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('nodes')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_failures: Schema.optionalKey(
            Schema.Array(TypesErrorCauseSchema).annotate({
              description:
                'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
            }),
          ),
          task_failures: Schema.optionalKey(
            Schema.Array(TypesTaskFailureSchema).annotate({
              description:
                'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
            }),
          ),
          nodes: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalReindexRethrottleReindexNodeSchema).annotate({
              description:
                'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
            }),
          ),
          tasks: Schema.optionalKey(
            GlobalReindexRethrottleReindexTasksSchema.annotate({
              description:
                'The tasks that were successfully rethrottled.\nAlways returned in serverless.\nReturned with `group_by=none` or `group_by=parents` in stack.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
