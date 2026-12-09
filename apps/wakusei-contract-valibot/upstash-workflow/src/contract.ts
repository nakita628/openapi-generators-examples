import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV2TriggerWorkflowUrl: oc
    .route({
      method: 'POST',
      path: '/v2/trigger/{workflowUrl}',
      tags: ['Runs'],
      summary: 'Trigger Workflow Run',
      description: 'Start a new workflow run.',
      successDescription: 'Workflow triggered successfully',
    })
    .input(v.object({ workflowUrl: v.string() }))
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
    ),
  postV2BatchTrigger: oc
    .route({
      method: 'POST',
      path: '/v2/batch/trigger',
      tags: ['Runs'],
      summary: 'Batch Trigger Workflow Runs',
      description: 'Start multiple workflow runs in a single request.',
      successStatus: 201,
      successDescription: 'Workflow runs triggered successfully',
    })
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
    ),
  deleteV2WorkflowsRunsWorkflowRunId: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/runs/{workflowRunId}',
      tags: ['Runs'],
      summary: 'Cancel Workflow Run',
      description: 'Cancel an ongoing workflow run.',
      successDescription: 'Workflow run cancelled successfully',
    })
    .input(v.object({ workflowRunId: v.string() })),
  deleteV2WorkflowsRuns: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/runs',
      tags: ['Runs'],
      summary: 'Bulk Cancel Workflow Runs',
      description: 'Cancel all matching workflow runs.',
      successDescription:
        'Workflow runs cancelled, or the bulk action is created when `async=true`.',
    })
    .input(
      v.object({
        workflowRunIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowUrlExactMatch: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'date-time' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'date-time' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    ),
  postV2MessagesMessageIdRetry: oc
    .route({
      method: 'POST',
      path: '/v2/messages/{messageId}/retry',
      tags: ['Runs'],
      summary: 'Retry a Step Now',
      description: 'Execute a workflow step that is waiting for its next retry immediately',
      successDescription: 'The step is scheduled for immediate execution.',
    })
    .input(v.object({ messageId: v.string() })),
  getV2WorkflowsBulkActions: oc
    .route({
      method: 'GET',
      path: '/v2/workflows/bulkActions',
      tags: ['Bulk Actions'],
      summary: 'List Bulk Actions',
      description: 'List all created bulk actions',
      successDescription: 'List of bulk actions',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    ),
  getV2WorkflowsBulkActionsActionId: oc
    .route({
      method: 'GET',
      path: '/v2/workflows/bulkActions/{actionId}',
      tags: ['Bulk Actions'],
      summary: 'Get a Bulk Action',
      description: 'Retrieve the details and progress of a bulk action',
      successDescription: 'Bulk action details',
    })
    .input(v.object({ actionId: v.string() }))
    .output(BulkActionSchema),
  getV2WorkflowsLogs: oc
    .route({
      method: 'GET',
      path: '/v2/workflows/logs',
      tags: ['Logs'],
      summary: 'List Workflow Run Logs',
      description:
        'List and filter workflow runs with their state, completed and in-progress steps, and step details.',
      successDescription: 'Workflow logs retrieved successfully',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        workflowUrl: v.optional(v.string()),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowRuns: v.optional(v.string()),
        state: v.optional(v.string()),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        trimBody: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    ),
  getV2WorkflowsDlq: oc
    .route({
      method: 'GET',
      path: '/v2/workflows/dlq',
      tags: ['DLQ'],
      summary: 'List Failed Workflow Runs',
      description:
        'List and paginate through all failed workflow runs currently in the DLQ.\n\nFailed workflows end up in the DLQ after exhausting all retry attempts. You can filter,\npaginate, and inspect these failures to understand what went wrong and decide whether to\nresume, restart, or delete them.\n',
      successDescription: 'List of failed workflow runs',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    ),
  deleteV2WorkflowsDlq: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/dlq',
      tags: ['DLQ'],
      summary: 'Delete Sync Bulk',
      description:
        'Delete multiple failed workflow runs from the DLQ.\n\nWhen a workflow run fails, it is moved to the DLQ. You can manually remove a failed workflow run from the DLQ using this endpoint. This is useful for cleaning up failed runs that you no longer wish to retry or analyze.\n',
      successDescription: 'Workflows deleted successfully',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
    ),
  deleteV2WorkflowsDlqBulk: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/dlq/bulk',
      tags: ['DLQ'],
      summary: 'Delete Async Bulk',
      description:
        'Create a bulk action that deletes every failed workflow run matching the query filters.',
      successDescription:
        'The background action was created or an identical in-progress action was returned.',
    })
    .input(
      v.object({
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(DLQBulkActionCreatedSchema),
  postV2WorkflowsDlqResumeBulk: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/resume/bulk',
      tags: ['DLQ'],
      summary: 'Resume Async Bulk',
      description:
        'Create a bulk action that resumes every failed workflow run matching the query filters. Omit all filters to resume the entire Workflow DLQ.',
      successDescription:
        'The background action was created or an identical in-progress action was returned.',
    })
    .input(
      v.object({
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(DLQBulkActionCreatedSchema),
  postV2WorkflowsDlqRestartBulk: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/restart/bulk',
      tags: ['DLQ'],
      summary: 'Restart Async Bulk',
      description:
        'Create a bulk action that restarts every failed workflow run matching the query filters.',
      successDescription:
        'The background action was created or an identical in-progress action was returned.',
    })
    .input(
      v.object({
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(DLQBulkActionCreatedSchema),
  deleteV2WorkflowsDlqMulti: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/dlq/multi',
      tags: ['DLQ'],
      summary: 'Delete Multiple IDs',
      description:
        'Delete only the supplied DLQ entries. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters.',
      successDescription: 'The specified DLQ entries were deleted.',
    })
    .input(
      v.object({
        dlqIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', minItems: 1, items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
          ),
        ),
      }),
    )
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
    ),
  getV2WorkflowsDlqDlqId: oc
    .route({
      method: 'GET',
      path: '/v2/workflows/dlq/{dlqId}',
      tags: ['DLQ'],
      summary: 'Get Failed Workflow Run',
      description: 'Get details of a specific failed workflow run from the DLQ.\n',
      successDescription: 'Failed workflow run details',
    })
    .input(v.object({ dlqId: v.string() }))
    .output(WorkflowDLQMessageSchema),
  deleteV2WorkflowsDlqDlqId: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/dlq/{dlqId}',
      tags: ['DLQ'],
      summary: 'Delete Single ID',
      description:
        'Delete a specific failed workflow run from the DLQ.\n\nUse this endpoint to remove a workflow from the DLQ after you have addressed the issue\nor determined that the workflow should not be retried.\n',
      successDescription: 'Workflow deleted successfully',
    })
    .input(v.object({ dlqId: v.string() })),
  postV2WorkflowsDlqResumeMulti: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/resume/multi',
      tags: ['DLQ'],
      summary: 'Resume Multiple IDs',
      description:
        'Resume the supplied failed Workflow runs from their failed steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      successDescription: 'The specified failed Workflow runs were resumed.',
    })
    .input(
      v.object({
        dlqIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', minItems: 1, items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
          ),
        ),
      }),
    )
    .output(DLQMultipleWorkflowResponseSchema),
  postV2WorkflowsDlqResumeDlqId: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/resume/{dlqId}',
      tags: ['DLQ'],
      summary: 'Resume Single ID',
      description:
        'Resume a failed workflow run from the DLQ at the step where it failed, without re-running completed steps.',
      successDescription: 'Workflow resumed successfully',
    })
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
    ),
  postV2WorkflowsDlqResume: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/resume',
      tags: ['DLQ'],
      summary: 'Resume Sync Bulk',
      description:
        "When a workflow run fails, it's automatically moved to the DLQ (Dead Letter Queue) where it can be analyzed and resumed. \n  The resume feature allows you to continue a failed workflow run from exactly where it failed, without re-executing successfully completed steps.\n\n  This is particularly useful for long-running workflows where you don't want to lose progress from successful steps when a single step fails.\n\n  When a workflow is resumed, it continues execution from the last failed step. A new workflow run ID is generated,\n  but the workflow maintains the state and results from previously completed steps.\n\n  This request processes one page and returns a cursor for the next page. For all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/resume/resume-bulk-action).\n  <Note>\n    You can make changes to the workflow code as long as these changes come after the failed steps. \n    However, making changes before the failed step will break the code and is not allowed.\n\n    For more details, check out [Handle workflow route code changes](/workflow/howto/changes) page.\n  </Note>\n",
      successDescription: 'Workflows resumed successfully',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
    ),
  postV2WorkflowsDlqRestartMulti: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/restart/multi',
      tags: ['DLQ'],
      summary: 'Restart Multiple IDs',
      description:
        'Restart the supplied failed Workflow runs from their first steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      successDescription: 'The specified failed Workflow runs were restarted.',
    })
    .input(
      v.object({
        dlqIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', minItems: 1, items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
          ),
        ),
      }),
    )
    .output(DLQMultipleWorkflowResponseSchema),
  postV2WorkflowsDlqRestartDlqId: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/restart/{dlqId}',
      tags: ['DLQ'],
      summary: 'Restart Single ID',
      description:
        'Restart a failed workflow run from the DLQ. The workflow will start from the beginning.\n\nUnlike resume, which continues from where the workflow failed, restart executes the entire workflow\nfrom the first step. A new workflow run ID is generated and all steps will be executed again.\n',
      successDescription: 'Workflow restarted successfully',
    })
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
    ),
  postV2WorkflowsDlqRestart: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/restart',
      tags: ['DLQ'],
      summary: 'Restart Sync Bulk',
      description:
        'Restart multiple failed workflow runs from the DLQ. Each workflow will start from the beginning.\n\nUnlike resume, which continues from where workflows failed, restart executes the entire workflows\nfrom the first step. New workflow run IDs are generated and all steps will be executed again.\n\nA maximum of 50 workflow runs can be restarted per request. If more runs are available, a cursor is returned, which can be used in subsequent requests to continue the operation. When no cursor is returned, all entries have been processed.\nEach restarted workflow run is assigned a new random Run ID.\nFor all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/restart/restart-bulk-action).\nTo restart specific entries, use [Multiple IDs](/workflow/api-reference/dlq/restart/restart-list-of-ids).\n',
      successDescription: 'Workflows restarted successfully',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        workflowUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowRunId: v.optional(v.string()),
        workflowCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64' }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        failureFunctionState: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
    ),
  postV2WorkflowsDlqCallbackDlqId: oc
    .route({
      method: 'POST',
      path: '/v2/workflows/dlq/callback/{dlqId}',
      tags: ['DLQ'],
      summary: 'Retry Failure Callback',
      successDescription: 'Failure callback retried successfully',
    })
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
    ),
  deleteV2WorkflowsDlqCallbackDlqId: oc
    .route({
      method: 'DELETE',
      path: '/v2/workflows/dlq/callback/{dlqId}',
      tags: ['DLQ'],
      summary: 'Cancel In-Progress Failure Callback',
      successStatus: 204,
    })
    .input(v.object({ dlqId: v.string() })),
  getV2FlowControl: oc
    .route({
      method: 'GET',
      path: '/v2/flowControl',
      tags: ['Flow Control'],
      summary: 'List Flow Control Keys',
      description: 'List all Flow Control keys',
      successDescription: 'Flow control keys retrieved successfully',
    })
    .output(v.array(FlowControlKeySchema)),
  getV2FlowControlFlowControlKey: oc
    .route({
      method: 'GET',
      path: '/v2/flowControl/{flowControlKey}',
      tags: ['Flow Control'],
      summary: 'Get Flow Control Key',
      description: 'Get details of a specific Flow Control key',
      successDescription: 'Flow control key details',
    })
    .input(v.object({ flowControlKey: v.string() }))
    .output(FlowControlKeySchema),
  postV2FlowControlFlowControlKeyPause: oc
    .route({
      method: 'POST',
      path: '/v2/flowControl/{flowControlKey}/pause',
      tags: ['Flow Control'],
      summary: 'Pause Flow Control Key',
      description: 'Pauses the delivery of messages associated with a specific flow-control key.',
      successDescription: 'The flow-control key has been paused.',
    })
    .input(v.object({ flowControlKey: v.string() })),
  postV2FlowControlFlowControlKeyResume: oc
    .route({
      method: 'POST',
      path: '/v2/flowControl/{flowControlKey}/resume',
      tags: ['Flow Control'],
      summary: 'Resume Flow Control Key',
      description: 'Resumes the delivery of messages associated with a specific flow-control key.',
      successDescription: 'The flow-control key has been resumed.',
    })
    .input(v.object({ flowControlKey: v.string() })),
  postV2FlowControlFlowControlKeyPin: oc
    .route({
      method: 'POST',
      path: '/v2/flowControl/{flowControlKey}/pin',
      tags: ['Flow Control'],
      summary: 'Pin Configuration for Flow Control Key',
      description: 'Pins a processing configuration for a specific flow-control key.',
      successDescription: 'The flow-control key configuration has been pinned.',
    })
    .input(
      v.object({
        flowControlKey: v.string(),
        parallelism: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        period: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postV2FlowControlFlowControlKeyUnpin: oc
    .route({
      method: 'POST',
      path: '/v2/flowControl/{flowControlKey}/unpin',
      tags: ['Flow Control'],
      summary: 'Unpin Configuration for Flow Control Key',
      description: 'Removes the pinned configuration for a specific flow-control key.',
      successDescription: 'The flow-control key configuration is pinned',
    })
    .input(
      v.object({
        flowControlKey: v.string(),
        parallelism: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
        rate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean' }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ default: false }),
          ),
        ),
      }),
    ),
  postV2FlowControlFlowControlKeyResetRate: oc
    .route({
      method: 'POST',
      path: '/v2/flowControl/{flowControlKey}/resetRate',
      tags: ['Flow Control'],
      summary: 'Reset Rate for Flow Control Key',
      description: 'Resets the rate configuration state for a specific flow-control key.',
      successDescription: 'The rate state for the flow-control key has been reset.',
    })
    .input(v.object({ flowControlKey: v.string() })),
  getV2GlobalParallelism: oc
    .route({
      method: 'GET',
      path: '/v2/globalParallelism',
      tags: ['Flow Control'],
      summary: 'Get Global Parallelism',
      description: 'Returns the current global parallelism usage across all flow control keys',
      successDescription: 'Global parallelism info retrieved successfully',
    })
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
    ),
  getV2Keys: oc
    .route({
      method: 'GET',
      path: '/v2/keys',
      tags: ['Signing Keys'],
      summary: 'Get Signing Keys',
      description: 'Retrieve your current and next signing keys',
      successDescription: 'Signing keys retrieved successfully',
    })
    .output(SigningKeysSchema),
  getV2KeysRotate: oc
    .route({
      method: 'GET',
      path: '/v2/keys/rotate',
      tags: ['Flow Control'],
      summary: 'Get Flow Control Key',
      description:
        'Get details of a specific Flow Control key.\n\nFlow Control keys are used to manage concurrency and rate limiting for workflow steps.\nThis endpoint returns the current waitlist size for the specified flow control key,\nwhich indicates how many workflow steps are currently waiting due to flow control constraints.\n',
      successDescription: 'Flow control key details',
    })
    .input(v.object({ flowControlKey: v.string() }))
    .output(FlowControlKeySchema),
  postV2KeysRotate: oc
    .route({
      method: 'POST',
      path: '/v2/keys/rotate',
      tags: ['Signing Keys'],
      summary: 'Rotate Signing Keys',
      description: 'Rotate your signing keys',
      successDescription: 'Keys rotated successfully',
    })
    .output(SigningKeysSchema),
  postV2NotifyEventId: oc
    .route({
      method: 'POST',
      path: '/v2/notify/{eventId}',
      tags: ['Notify'],
      summary: 'Notify Event',
      description:
        'Notify an event to all waiters listening for that event ID.\n\nThis endpoint broadcasts an event to all active waiters that are waiting for the specified event.\nEach waiting workflow step receives the event data and continues execution.\n\n**Important:** This is an "unsafe notify" operation - if there are no active waiters when the\nnotification is sent, the event is lost and will not be delivered later. For guaranteed delivery\nwithin a specific workflow run, use the `/v2/notify/{workflowRunId}/{eventId}` endpoint instead.\n',
      successStatus: 201,
      successDescription: 'Event notification sent successfully',
    })
    .input(v.object({ eventId: v.string() }))
    .output(
      v.pipe(
        v.array(NotifyResponseSchema),
        v.description('Array of notification results, one for each notified waiter.'),
      ),
    ),
  postV2NotifyWorkflowRunIdEventId: oc
    .route({
      method: 'POST',
      path: '/v2/notify/{workflowRunId}/{eventId}',
      tags: ['Notify'],
      summary: 'Notify Workflow Run Event',
      description:
        'Notify an event to a specific workflow run\'s waiters.\n\nThis endpoint sends an event notification to waiters within a specific workflow run.\nUnlike the general notify endpoint, this uses a "safe notify" mechanism that guarantees\ndelivery even if no waiter is currently active.\n\n**Safe Notify Behavior:**\n- If a waiter is currently active, it receives the notification immediately\n- If no waiter is active, the notification is saved in the database\n- When a waiter becomes active later, it will consume the saved notification\n- This ensures events are never lost due to timing issues\n',
      successStatus: 201,
      successDescription: 'Event notification sent or saved successfully',
    })
    .input(v.object({ workflowRunId: v.string(), eventId: v.string() }))
    .output(NotifyResponseSchema),
  getV2WaitersEventId: oc
    .route({
      method: 'GET',
      path: '/v2/waiters/{eventId}',
      tags: ['Notify'],
      summary: 'List Waiters',
      description:
        'List all active waiters for a specific event ID.\n\nReturns information about all workflow runs that are currently waiting for the specified event.\n',
      successDescription: 'List of active waiters',
    })
    .input(v.object({ eventId: v.string() }))
    .output(
      v.pipe(
        v.array(WaiterSchema),
        v.description('Array of waiters currently listening for this event.'),
      ),
    ),
}
