import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BulkActionSchema,
  FlowControlKeySchema,
  NotifyResponseSchema,
  SigningKeysSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../components'

export const postV2TriggerWorkflowUrl = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BatchTrigger = os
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
          workflowRunId: v.pipe(v.string(), v.description('The ID of the triggered workflow run.')),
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
            v.description('The unix timestamp in milliseconds when the workflow run was created.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsRunsWorkflowRunId = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/runs/{workflowRunId}',
    tags: ['Runs'],
    summary: 'Cancel Workflow Run',
    description: 'Cancel an ongoing workflow run.',
    successDescription: 'Workflow run cancelled successfully',
  })
  .input(v.object({ workflowRunId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsRuns = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/runs',
    tags: ['Runs'],
    summary: 'Bulk Cancel Workflow Runs',
    description: 'Cancel all matching workflow runs.',
    successDescription: 'Workflow runs cancelled, or the bulk action is created when `async=true`.',
  })
  .input(
    v.object({
      workflowRunIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowUrlExactMatch: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      callerIp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowControlKey: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      host: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      async: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2MessagesMessageIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/messages/{messageId}/retry',
    tags: ['Runs'],
    summary: 'Retry a Step Now',
    description: 'Execute a workflow step that is waiting for its next retry immediately',
    successDescription: 'The step is scheduled for immediate execution.',
  })
  .input(v.object({ messageId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsBulkActions = os
  .route({
    method: 'GET',
    path: '/v2/workflows/bulkActions',
    tags: ['Bulk Actions'],
    summary: 'List Bulk Actions',
    description: 'List the bulk actions created by filter-based workflow run cancels',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsBulkActionsActionId = os
  .route({
    method: 'GET',
    path: '/v2/workflows/bulkActions/{actionId}',
    tags: ['Bulk Actions'],
    summary: 'Get a Bulk Action',
    description: 'Retrieve the details and progress of a bulk action',
    successDescription: 'Bulk action details',
  })
  .input(v.object({ actionId: v.string() }))
  .output(BulkActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsLogs = os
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      workflowRuns: v.optional(v.string()),
      state: v.optional(v.string()),
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsDlq = os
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      workflowUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowRunId: v.optional(v.string()),
      workflowCreatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      failureFunctionState: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      callerIp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowControlKey: v.optional(
        v.pipe(
          v.unknown(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlq = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/dlq',
    tags: ['DLQ'],
    summary: 'Bulk Delete Failed Workflow Runs',
    description:
      'Delete multiple failed workflow runs from the DLQ.\n\nWhen a workflow run fails, it is moved to the DLQ. You can manually remove a failed workflow run from the DLQ using this endpoint. This is useful for cleaning up failed runs that you no longer wish to retry or analyze.\n\nYou can either specify specific DLQ IDs to delete, or use filters to delete matching workflows.\nWhen using filters without DLQ IDs, the operation supports pagination via cursor.\n',
    successDescription: 'Workflows deleted successfully',
  })
  .input(
    v.object({
      dlqIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      workflowUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowRunId: v.optional(v.string()),
      workflowCreatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      failureFunctionState: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      callerIp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowControlKey: v.optional(
        v.pipe(
          v.unknown(),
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
          v.description(
            'Pagination cursor for the next batch. Only present when using filters without DLQ IDs.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsDlqDlqId = os
  .route({
    method: 'GET',
    path: '/v2/workflows/dlq/{dlqId}',
    tags: ['DLQ'],
    summary: 'Get Failed Workflow Run',
    description: 'Get details of a specific failed workflow run from the DLQ.\n',
    successDescription: 'Failed workflow run details',
  })
  .input(v.object({ dlqId: v.string() }))
  .output(WorkflowDLQMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqDlqId = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/dlq/{dlqId}',
    tags: ['DLQ'],
    summary: 'Delete Failed Workflow Run',
    description:
      'Delete a specific failed workflow run from the DLQ.\n\nUse this endpoint to remove a workflow from the DLQ after you have addressed the issue\nor determined that the workflow should not be retried.\n',
    successDescription: 'Workflow deleted successfully',
  })
  .input(v.object({ dlqId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResumeDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/resume/{dlqId}',
    tags: ['DLQ'],
    summary: 'Resume Workflow from DLQ',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResume = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/resume',
    tags: ['DLQ'],
    summary: 'Bulk Resume Workflows from DLQ',
    description:
      "When a workflow run fails, it's automatically moved to the DLQ (Dead Letter Queue) where it can be analyzed and resumed. \n  The resume feature allows you to continue a failed workflow run from exactly where it failed, without re-executing successfully completed steps.\n\n  This is particularly useful for long-running workflows where you don't want to lose progress from successful steps when a single step fails.\n\n  When a workflow is resumed, it continues execution from the last failed step. A new workflow run ID is generated,\n  but the workflow maintains the state and results from previously completed steps.\n\n  <Note>\n    You can make changes to the workflow code as long as these changes come after the failed steps. \n    However, making changes before the failed step will break the code and is not allowed.\n\n    For more details, check out [Handle workflow route code changes](/workflow/howto/changes) page.\n  </Note>\n",
    successDescription: 'Workflows resumed successfully',
  })
  .input(
    v.object({
      dlqIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      workflowUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowRunId: v.optional(v.string()),
      workflowCreatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      failureFunctionState: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      callerIp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowControlKey: v.optional(
        v.pipe(
          v.unknown(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestartDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/restart/{dlqId}',
    tags: ['DLQ'],
    summary: 'Restart Workflow from DLQ',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestart = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/restart',
    tags: ['DLQ'],
    summary: 'Bulk Restart Workflows from DLQ',
    description:
      'Restart multiple failed workflow runs from the DLQ. Each workflow will start from the beginning.\n\nUnlike resume, which continues from where workflows failed, restart executes the entire workflows\nfrom the first step. New workflow run IDs are generated and all steps will be executed again.\n\nA maximum of 50 workflow runs can be restarted per request. If more runs are available, a cursor is returned, which can be used in subsequent requests to continue the operation. When no cursor is returned, all entries have been processed.\nEach restarted workflow run is assigned a new random Run ID.\n',
    successDescription: 'Workflows restarted successfully',
  })
  .input(
    v.object({
      dlqIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      workflowUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workflowRunId: v.optional(v.string()),
      workflowCreatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      failureFunctionState: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      callerIp: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowControlKey: v.optional(
        v.pipe(
          v.unknown(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqCallbackDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/callback/{dlqId}',
    tags: ['DLQ'],
    summary: 'Retry Failure Callback',
    description:
      'If the failure callback for a workflow run has failed, you can use this endpoint to manually trigger the failure callback again. \nThis is useful for ensuring that your system is notified of workflow failures even if the original callback attempt did not succeed.\n\nThe state of the failure callback for each workflow run is included in the DLQ message response as failureCallbackInfo.state. \nYou can filter for all workflow runs with a failed failure callback by using the failureCallbackState filter when listing workflow runs in the DLQ with the `/v2/workflows/dlq` endpoint.\n',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqCallbackDlqId = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/dlq/callback/{dlqId}',
    tags: ['DLQ'],
    summary: 'Cancel In-Progress Failure Callback',
    description:
      "Cancel an in-progress failure callback for a failed workflow.\n\nWhen you retry a failed failure callback using the POST endpoint, it enters an in-progress state.\nThis endpoint allows you to cancel that in-progress callback before it completes.\n\nThe callback must be in an in-progress state. If there's no in-progress callback,\nthe request will fail with a 400 error.\n",
    successStatus: 204,
  })
  .input(v.object({ dlqId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FlowControl = os
  .route({
    method: 'GET',
    path: '/v2/flowControl',
    tags: ['Flow Control'],
    summary: 'List Flow Control Keys',
    description: 'List all Flow Control keys',
    successDescription: 'Flow control keys retrieved successfully',
  })
  .output(v.array(FlowControlKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FlowControlFlowControlKey = os
  .route({
    method: 'GET',
    path: '/v2/flowControl/{flowControlKey}',
    tags: ['Flow Control'],
    summary: 'Get Flow Control Key',
    description: 'Get details of a specific Flow Control key',
    successDescription: 'Flow control key details',
  })
  .input(v.object({ flowControlKey: v.string() }))
  .output(FlowControlKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FlowControlFlowControlKeyPause = os
  .route({
    method: 'POST',
    path: '/v2/flowControl/{flowControlKey}/pause',
    tags: ['Flow Control'],
    summary: 'Pause Flow Control Key',
    description: 'Pauses the delivery of messages associated with a specific flow-control key.',
    successDescription: 'The flow-control key has been paused.',
  })
  .input(v.object({ flowControlKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FlowControlFlowControlKeyResume = os
  .route({
    method: 'POST',
    path: '/v2/flowControl/{flowControlKey}/resume',
    tags: ['Flow Control'],
    summary: 'Resume Flow Control Key',
    description: 'Resumes the delivery of messages associated with a specific flow-control key.',
    successDescription: 'The flow-control key has been resumed.',
  })
  .input(v.object({ flowControlKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FlowControlFlowControlKeyPin = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FlowControlFlowControlKeyUnpin = os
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
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rate: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FlowControlFlowControlKeyResetRate = os
  .route({
    method: 'POST',
    path: '/v2/flowControl/{flowControlKey}/resetRate',
    tags: ['Flow Control'],
    summary: 'Reset Rate for Flow Control Key',
    description: 'Resets the rate configuration state for a specific flow-control key.',
    successDescription: 'The rate state for the flow-control key has been reset.',
  })
  .input(v.object({ flowControlKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2GlobalParallelism = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Keys = os
  .route({
    method: 'GET',
    path: '/v2/keys',
    tags: ['Signing Keys'],
    summary: 'Get Signing Keys',
    description: 'Retrieve your current and next signing keys',
    successDescription: 'Signing keys retrieved successfully',
  })
  .output(SigningKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KeysRotate = os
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
  .output(FlowControlKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KeysRotate = os
  .route({
    method: 'POST',
    path: '/v2/keys/rotate',
    tags: ['Signing Keys'],
    summary: 'Rotate Signing Keys',
    description: 'Rotate your signing keys',
    successDescription: 'Keys rotated successfully',
  })
  .output(SigningKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NotifyEventId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NotifyWorkflowRunIdEventId = os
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
  .output(NotifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WaitersEventId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
