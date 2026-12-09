import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BulkActionSchema,
  DLQBulkActionCreatedSchema,
  DLQMultipleWorkflowResponseSchema,
  FlowControlKeySchema,
  NotifyResponseSchema,
  SigningKeysSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2TriggerWorkflowUrl: t.procedure
    .input(z.object({ workflowUrl: z.string(), body: z.object({}) }))
    .output(
      z.object({
        workflowRunId: z
          .string()
          .meta({ description: 'The ID of the triggered workflow run.' })
          .exactOptional(),
        workflowCreatedAt: z
          .number()
          .meta({ description: 'The timestamp when the workflow run was created.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchTrigger: t.procedure
    .input(
      z.array(
        z.object({
          destination: z.string().meta({ description: 'The URL of the workflow to trigger.' }),
          body: z
            .string()
            .meta({
              description:
                'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
            })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description:
                'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.array(
        z.object({
          workflowRunId: z
            .string()
            .meta({ description: 'The ID of the triggered workflow run.' })
            .exactOptional(),
          workflowCreatedAt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The unix timestamp in milliseconds when the workflow run was created.',
            })
            .exactOptional(),
          deduplicated: z
            .boolean()
            .meta({
              description:
                'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRunsWorkflowRunId: t.procedure
    .input(z.object({ workflowRunId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRuns: t.procedure
    .input(
      z.object({
        workflowRunIds: z.array(z.string()).exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowUrlExactMatch: z.boolean().default(false).exactOptional(),
        fromDate: z.number().exactOptional(),
        toDate: z.number().exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        host: z.array(z.string()).exactOptional(),
        path: z.array(z.string()).exactOptional(),
        async: z.boolean().default(false).exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        cancelled: z
          .int()
          .meta({
            description:
              'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
          })
          .exactOptional(),
        actionId: z
          .string()
          .meta({
            description:
              'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure
    .input(z.object({ messageId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActions: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        count: z.int().min(1).max(1000).default(100).exactOptional(),
        state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
      }),
    )
    .output(
      z.object({
        bulkActions: z.array(BulkActionSchema).exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActionsActionId: t.procedure
    .input(z.object({ actionId: z.string() }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsLogs: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        workflowUrl: z.string().exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowRuns: z.string().exactOptional(),
        state: z.string().exactOptional(),
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        count: z.int().max(1000).default(1000).exactOptional(),
        trimBody: z.int().default(-1).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        flowControlKey: z.string().exactOptional(),
        callerIp: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor for the next page. Empty if no more results.' })
          .exactOptional(),
        runs: z
          .array(WorkflowRunSchema)
          .meta({ description: 'Array of complete workflow runs with all steps and metadata.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlq: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        count: z.int().max(100).default(100).exactOptional(),
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor for the next page. Empty if no more results.' })
          .exactOptional(),
        messages: z
          .array(WorkflowDLQMessageSchema)
          .meta({ description: 'Array of failed workflow messages.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlq: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        count: z.int().exactOptional(),
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        deleted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of workflow runs that were deleted.' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor for the next batch, when more results remain.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqBulk: t.procedure
    .input(
      z.object({
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeBulk: t.procedure
    .input(
      z.object({
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartBulk: t.procedure
    .input(
      z.object({
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqMulti: t.procedure
    .input(z.object({ dlqIds: z.array(z.string()).min(1).exactOptional() }))
    .output(
      z.object({
        deleted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of DLQ entries deleted.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlqDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(WorkflowDLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqDlqId: t.procedure.input(z.object({ dlqId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WorkflowsDlqResumeMulti: t.procedure
    .input(z.object({ dlqIds: z.array(z.string()).min(1).exactOptional() }))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(
      z.object({
        workflowRunId: z
          .string()
          .meta({
            description:
              'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
          })
          .exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResume: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        count: z.int().exactOptional(),
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        workflowRuns: z
          .array(
            z.object({
              workflowRunId: z
                .string()
                .meta({
                  description:
                    'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
                })
                .exactOptional(),
              workflowCreatedAt: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of resumed workflow runs.' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartMulti: t.procedure
    .input(z.object({ dlqIds: z.array(z.string()).min(1).exactOptional() }))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(
      z.object({
        workflowRunId: z
          .string()
          .meta({
            description:
              'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
          })
          .exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestart: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        count: z.int().exactOptional(),
        fromDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        toDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        workflowUrl: z.array(z.string()).exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        label: z.array(z.string()).exactOptional(),
        failureFunctionState: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        workflowRuns: z
          .array(
            z.object({
              workflowRunId: z
                .string()
                .meta({
                  description:
                    'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
                })
                .exactOptional(),
              workflowCreatedAt: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of restarted workflow runs.' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(
      z.object({
        workflowRunId: z
          .string()
          .meta({ description: 'The ID of the workflow run.' })
          .exactOptional(),
        workflowCreatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControl: t.procedure.output(z.array(FlowControlKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(z.object({ flowControlKey: z.string() }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(z.object({ flowControlKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(z.object({ flowControlKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      z.object({
        flowControlKey: z.string(),
        parallelism: z.int().exactOptional(),
        rate: z.int().exactOptional(),
        period: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(
      z.object({
        flowControlKey: z.string(),
        parallelism: z.boolean().default(false).exactOptional(),
        rate: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(z.object({ flowControlKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      z.object({
        parallelismMax: z
          .int()
          .meta({ description: 'The configured maximum global parallelism' })
          .exactOptional(),
        parallelismCount: z
          .int()
          .meta({ description: 'The current number of messages running globally in parallel' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(SigningKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2KeysRotate: t.procedure
    .input(z.object({ flowControlKey: z.string() }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2NotifyEventId: t.procedure
    .input(z.object({ eventId: z.string(), body: z.object({}) }))
    .output(
      z
        .array(NotifyResponseSchema)
        .meta({ description: 'Array of notification results, one for each notified waiter.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NotifyWorkflowRunIdEventId: t.procedure
    .input(z.object({ workflowRunId: z.string(), eventId: z.string(), body: z.object({}) }))
    .output(NotifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WaitersEventId: t.procedure
    .input(z.object({ eventId: z.string() }))
    .output(
      z
        .array(WaiterSchema)
        .meta({ description: 'Array of waiters currently listening for this event.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
