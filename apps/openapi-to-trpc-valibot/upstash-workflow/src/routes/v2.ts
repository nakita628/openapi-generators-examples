import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ workflowUrl: v.string(), body: v.object({}) }))
    .output(
      v.partial(
        v.object({
          workflowRunId: v.pipe(v.string(), v.description('The ID of the triggered workflow run.')),
          workflowCreatedAt: v.pipe(
            v.number(),
            v.description('The timestamp when the workflow run was created.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchTrigger: t.procedure
    .input(
      v.array(
        v.object({
          destination: v.pipe(v.string(), v.description('The URL of the workflow to trigger.')),
          body: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
              ),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            workflowRunId: v.pipe(
              v.string(),
              v.description('The ID of the triggered workflow run.'),
            ),
            workflowCreatedAt: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The unix timestamp in milliseconds when the workflow run was created.',
              ),
            ),
            deduplicated: v.pipe(
              v.boolean(),
              v.description(
                'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
              ),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRunsWorkflowRunId: t.procedure
    .input(v.object({ workflowRunId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRuns: t.procedure
    .input(
      v.object({
        workflowRunIds: v.optional(v.array(v.string())),
        workflowUrl: v.optional(v.array(v.string())),
        workflowUrlExactMatch: v.optional(v.boolean(), false),
        fromDate: v.optional(v.number()),
        toDate: v.optional(v.number()),
        callerIp: v.optional(v.array(v.string())),
        flowControlKey: v.optional(v.array(v.string())),
        label: v.optional(v.array(v.string())),
        host: v.optional(v.array(v.string())),
        path: v.optional(v.array(v.string())),
        async: v.optional(v.boolean(), false),
        count: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          cancelled: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
            ),
          ),
          actionId: v.pipe(
            v.string(),
            v.description(
              'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure
    .input(v.object({ messageId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActions: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        state: v.optional(v.picklist(['IN_PROGRESS', 'FINISHED'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          bulkActions: v.array(BulkActionSchema),
          cursor: v.pipe(
            v.string(),
            v.description(
              'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActionsActionId: t.procedure
    .input(v.object({ actionId: v.string() }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsLogs: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        workflowUrl: v.optional(v.string()),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        workflowRuns: v.optional(v.string()),
        state: v.optional(v.string()),
        fromDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 1000),
        trimBody: v.optional(v.pipe(v.number(), v.integer()), -1),
        label: v.optional(v.array(v.string())),
        flowControlKey: v.optional(v.string()),
        callerIp: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description('Pagination cursor for the next page. Empty if no more results.'),
          ),
          runs: v.pipe(
            v.array(WorkflowRunSchema),
            v.description('Array of complete workflow runs with all steps and metadata.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlq: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
        fromDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        workflowUrl: v.optional(v.array(v.string())),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        label: v.optional(v.array(v.string())),
        failureFunctionState: v.optional(v.array(v.string())),
        callerIp: v.optional(v.array(v.string())),
        flowControlKey: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description('Pagination cursor for the next page. Empty if no more results.'),
          ),
          messages: v.pipe(
            v.array(WorkflowDLQMessageSchema),
            v.description('Array of failed workflow messages.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlq: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          count: v.pipe(v.number(), v.integer()),
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          deleted: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of workflow runs that were deleted.'),
          ),
          cursor: v.pipe(
            v.string(),
            v.description('Pagination cursor for the next batch, when more results remain.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqBulk: t.procedure
    .input(
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeBulk: t.procedure
    .input(
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartBulk: t.procedure
    .input(
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqMulti: t.procedure
    .input(v.partial(v.object({ dlqIds: v.pipe(v.array(v.string()), v.minLength(1)) })))
    .output(
      v.object({
        deleted: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of DLQ entries deleted.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlqDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(WorkflowDLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqDlqId: t.procedure.input(v.object({ dlqId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WorkflowsDlqResumeMulti: t.procedure
    .input(v.partial(v.object({ dlqIds: v.pipe(v.array(v.string()), v.minLength(1)) })))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(
      v.partial(
        v.object({
          workflowRunId: v.pipe(
            v.string(),
            v.description(
              'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
            ),
          ),
          workflowCreatedAt: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResume: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          count: v.pipe(v.number(), v.integer()),
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          workflowRuns: v.pipe(
            v.array(
              v.partial(
                v.object({
                  workflowRunId: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
                    ),
                  ),
                  workflowCreatedAt: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Array of resumed workflow runs.'),
          ),
          cursor: v.pipe(
            v.string(),
            v.description(
              'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartMulti: t.procedure
    .input(v.partial(v.object({ dlqIds: v.pipe(v.array(v.string()), v.minLength(1)) })))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(
      v.partial(
        v.object({
          workflowRunId: v.pipe(
            v.string(),
            v.description(
              'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
            ),
          ),
          workflowCreatedAt: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestart: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          count: v.pipe(v.number(), v.integer()),
          fromDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          workflowUrl: v.array(v.string()),
          workflowRunId: v.string(),
          workflowCreatedAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          label: v.array(v.string()),
          failureFunctionState: v.array(v.string()),
          callerIp: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          workflowRuns: v.pipe(
            v.array(
              v.partial(
                v.object({
                  workflowRunId: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
                    ),
                  ),
                  workflowCreatedAt: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Array of restarted workflow runs.'),
          ),
          cursor: v.pipe(
            v.string(),
            v.description(
              'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(
      v.partial(
        v.object({
          workflowRunId: v.pipe(v.string(), v.description('The ID of the workflow run.')),
          workflowCreatedAt: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControl: t.procedure.output(v.array(FlowControlKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(v.object({ flowControlKey: v.string() }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(v.object({ flowControlKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(v.object({ flowControlKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      v.object({
        flowControlKey: v.string(),
        parallelism: v.optional(v.pipe(v.number(), v.integer())),
        rate: v.optional(v.pipe(v.number(), v.integer())),
        period: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(
      v.object({
        flowControlKey: v.string(),
        parallelism: v.optional(v.boolean(), false),
        rate: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(v.object({ flowControlKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      v.partial(
        v.object({
          parallelismMax: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The configured maximum global parallelism'),
          ),
          parallelismCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The current number of messages running globally in parallel'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(SigningKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2KeysRotate: t.procedure
    .input(v.object({ flowControlKey: v.string() }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2NotifyEventId: t.procedure
    .input(v.object({ eventId: v.string(), body: v.object({}) }))
    .output(
      v.pipe(
        v.array(NotifyResponseSchema),
        v.description('Array of notification results, one for each notified waiter.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NotifyWorkflowRunIdEventId: t.procedure
    .input(v.object({ workflowRunId: v.string(), eventId: v.string(), body: v.object({}) }))
    .output(NotifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WaitersEventId: t.procedure
    .input(v.object({ eventId: v.string() }))
    .output(
      v.pipe(
        v.array(WaiterSchema),
        v.description('Array of waiters currently listening for this event.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
