import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        task_id: TypesTaskIdSchema,
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z
          .boolean()
          .meta({ description: 'Present and `true` when `wait_for_completion=false`.' })
          .exactOptional(),
        completed: z
          .boolean()
          .meta({
            description:
              'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
          })
          .exactOptional(),
        id: TypesTaskIdSchema.meta({
          description:
            'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations. Present when `wait_for_completion=true`.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A sanitized description of the reindex operation.' })
          .exactOptional(),
        start_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'The time at which the reindex task started, in milliseconds since the Unix epoch.',
        }).exactOptional(),
        start_time: z
          .string()
          .meta({
            description:
              'The time at which the reindex task started, as an ISO 8601 formatted string.',
          })
          .exactOptional(),
        running_time: TypesDurationSchema.meta({
          description:
            'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
        }).exactOptional(),
        running_time_in_nanos: TypesDurationValueUnitNanosSchema.meta({
          description: 'The elapsed running time of the reindex task, in nanoseconds.',
        }).exactOptional(),
        cancelled: z
          .boolean()
          .meta({ description: 'Whether the reindex task has been cancelled.' })
          .exactOptional(),
        status: TypesReindexStatusSchema.meta({
          description: 'The status of the reindex operation at the time of cancellation.',
        }).exactOptional(),
        error: TypesErrorCauseSchema.meta({
          description: 'The error that caused the reindex task to fail, if any.',
        }).exactOptional(),
        response: TypesReindexTaskResultSchema.meta({
          description:
            'The final result of the reindex operation, if it completed before being cancelled.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindexTaskId: t.procedure
    .input(
      z.object({
        task_id: TypesTaskIdSchema,
        wait_for_completion: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        completed: z.boolean().meta({ description: 'Whether the reindex task has completed.' }),
        id: TypesTaskIdSchema.meta({
          description:
            'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations.',
        }),
        description: z
          .string()
          .meta({
            description:
              'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
          })
          .exactOptional(),
        start_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'The time at which the reindex task started, in milliseconds since the Unix epoch.',
        }),
        start_time: z
          .string()
          .meta({
            description:
              'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
          })
          .exactOptional(),
        running_time: TypesDurationSchema.meta({
          description:
            'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
        }).exactOptional(),
        running_time_in_nanos: TypesDurationValueUnitNanosSchema.meta({
          description: 'The elapsed running time of the reindex task, in nanoseconds.',
        }),
        cancelled: z
          .boolean()
          .meta({ description: 'Whether the reindex task has been cancelled.' }),
        status: TypesReindexStatusSchema.meta({
          description: 'The current progress of the reindex operation.',
        }).exactOptional(),
        error: TypesErrorCauseSchema.meta({
          description: 'The error that caused the reindex task to fail, if any.',
        }).exactOptional(),
        response: TypesReindexTaskResultSchema.meta({
          description:
            'The final result of the completed reindex operation, if the task has finished successfully.',
        }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindex: t.procedure
    .input(z.object({ detailed: z.boolean().default(false).exactOptional() }))
    .output(
      z.object({
        reindex: z
          .array(TypesReindexTaskInfoSchema)
          .meta({ description: 'The list of currently running reindex tasks.' }),
        task_failures: z
          .array(TypesTaskFailureSchema)
          .meta({
            description:
              'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
          })
          .exactOptional(),
        node_failures: z
          .array(TypesErrorCauseSchema)
          .meta({
            description:
              'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindex: t.procedure
    .input(
      z.object({
        refresh: z.boolean().default(false).exactOptional(),
        requests_per_second: z.number().default(-1).exactOptional(),
        scroll: TypesDurationSchema.default('5m').exactOptional(),
        slices: TypesSlicesSchema.default('1').exactOptional(),
        max_docs: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort')
          .meta({
            description: 'Indicates whether to continue reindexing even when there are conflicts.',
          })
          .exactOptional(),
        dest: GlobalReindexDestinationSchema.meta({
          description: 'The destination you are copying to.',
        }),
        script: TypesScriptSchema.meta({
          description:
            'The script to run to update the document source or metadata when reindexing.',
        }).exactOptional(),
        source: GlobalReindexSourceSchema.meta({ description: 'The source you are copying from.' }),
      }),
    )
    .output(
      z.object({
        batches: z
          .number()
          .meta({
            description: 'The number of scroll responses that were pulled back by the reindex.',
          })
          .exactOptional(),
        created: z
          .number()
          .meta({ description: 'The number of documents that were successfully created.' })
          .exactOptional(),
        deleted: z
          .number()
          .meta({ description: 'The number of documents that were successfully deleted.' })
          .exactOptional(),
        failures: z
          .array(TypesBulkByPaginatedSearchFailureSchema)
          .meta({
            description:
              'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
          })
          .exactOptional(),
        noops: z
          .number()
          .meta({
            description:
              'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
          })
          .exactOptional(),
        retries: TypesRetriesSchema.meta({
          description: 'The number of retries attempted by reindex.',
        }).exactOptional(),
        requests_per_second: z
          .number()
          .meta({
            description: 'The number of requests per second effectively run during the reindex.',
          })
          .exactOptional(),
        slice_id: z.number().exactOptional(),
        slices: z
          .array(TypesReindexStatusSchema)
          .meta({ description: 'Status of each slice if the reindex was sliced' })
          .exactOptional(),
        task: TypesTaskIdSchema.exactOptional(),
        throttled_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
        }).exactOptional(),
        throttled_until_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'This field should always be equal to zero in a reindex response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) that a throttled request will be run again in order to conform to `requests_per_second`.',
        }).exactOptional(),
        timed_out: z
          .boolean()
          .meta({
            description:
              'If any of the requests that ran during the reindex timed out, it is `true`.',
          })
          .exactOptional(),
        took: TypesDurationValueUnitMillisSchema.meta({
          description: 'The total milliseconds the entire operation took.',
        }).exactOptional(),
        total: z
          .number()
          .meta({ description: 'The number of documents that were successfully processed.' })
          .exactOptional(),
        updated: z
          .number()
          .meta({
            description:
              'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
          })
          .exactOptional(),
        version_conflicts: z
          .number()
          .meta({ description: 'The number of version conflicts that occurred.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      z.object({
        task_id: TypesIdSchema,
        requests_per_second: z.number(),
        group_by: TasksTypesGroupBySchema.default('nodes').exactOptional(),
      }),
    )
    .output(
      z.object({
        node_failures: z
          .array(TypesErrorCauseSchema)
          .meta({
            description:
              'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
          })
          .exactOptional(),
        task_failures: z
          .array(TypesTaskFailureSchema)
          .meta({
            description:
              'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
          })
          .exactOptional(),
        nodes: z
          .record(z.string(), GlobalReindexRethrottleReindexNodeSchema)
          .meta({
            description:
              'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
          })
          .exactOptional(),
        tasks: GlobalReindexRethrottleReindexTasksSchema.meta({
          description:
            'The tasks that were successfully rethrottled.\nAlways returned in serverless.\nReturned with `group_by=none` or `group_by=parents` in stack.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
