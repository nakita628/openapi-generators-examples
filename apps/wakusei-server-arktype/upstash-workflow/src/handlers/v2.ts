import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV2TriggerWorkflowUrl = os
  .route({
    method: 'POST',
    path: '/v2/trigger/{workflowUrl}',
    tags: ['Runs'],
    summary: 'Trigger Workflow Run',
    description: 'Start a new workflow run.',
    successDescription: 'Workflow triggered successfully',
  })
  .input(type({ workflowUrl: type('string') }))
  .output(
    type({
      'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
      'workflowCreatedAt?': type('number').describe(
        'The timestamp when the workflow run was created.',
      ),
    }),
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
    type(
      type({
        destination: type('string').describe('The URL of the workflow to trigger.'),
        'body?': type('string').describe(
          'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
        ),
        'headers?': type({ '[string]': 'string' }).describe(
          'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
        ),
      }),
    ).array(),
  )
  .output(
    type(
      type({
        'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The unix timestamp in milliseconds when the workflow run was created.'),
        'deduplicated?': type('boolean').describe(
          'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
        ),
      }),
    ).array(),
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
  .input(type({ workflowRunId: type('string') }))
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
    type({
      'workflowRunIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowUrlExactMatch?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fromDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'toDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'host?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'cancelled?': type('number.integer').describe(
        'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
      ),
      'actionId?': type('string').describe(
        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      ),
    }),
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
  .input(type({ messageId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WorkflowsBulkActions = os
  .route({
    method: 'GET',
    path: '/v2/workflows/bulkActions',
    tags: ['Bulk Actions'],
    summary: 'List Bulk Actions',
    description: 'List all created bulk actions',
    successDescription: 'List of bulk actions',
  })
  .input(
    type({
      'cursor?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'state?': type("'IN_PROGRESS' | 'FINISHED'"),
    }),
  )
  .output(
    type({
      'bulkActions?': type(BulkActionSchema).array(),
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      ),
    }),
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
  .input(type({ actionId: type('string') }))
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
    type({
      'cursor?': type('string'),
      'workflowUrl?': type('string'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowRuns?': type('string'),
      'state?': type('string'),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'trimBody?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('string'),
      'callerIp?': type('string'),
    }),
  )
  .output(
    type({
      'cursor?': type('string').describe(
        'Pagination cursor for the next page. Empty if no more results.',
      ),
      'runs?': type(WorkflowRunSchema)
        .array()
        .describe('Array of complete workflow runs with all steps and metadata.'),
    }),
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
    type({
      'cursor?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'cursor?': type('string').describe(
        'Pagination cursor for the next page. Empty if no more results.',
      ),
      'messages?': type(WorkflowDLQMessageSchema)
        .array()
        .describe('Array of failed workflow messages.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlq = os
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
    type({
      'cursor?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'deleted?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of workflow runs that were deleted.'),
      'cursor?': type('string').describe(
        'Pagination cursor for the next batch, when more results remain.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqBulk = os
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
    type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(DLQBulkActionCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResumeBulk = os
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
    type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(DLQBulkActionCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestartBulk = os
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
    type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(DLQBulkActionCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqMulti = os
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
    type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    }),
  )
  .output(
    type({
      deleted: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of DLQ entries deleted.'),
    }),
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
  .input(type({ dlqId: type('string') }))
  .output(WorkflowDLQMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqDlqId = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/dlq/{dlqId}',
    tags: ['DLQ'],
    summary: 'Delete Single ID',
    description:
      'Delete a specific failed workflow run from the DLQ.\n\nUse this endpoint to remove a workflow from the DLQ after you have addressed the issue\nor determined that the workflow should not be retried.\n',
    successDescription: 'Workflow deleted successfully',
  })
  .input(type({ dlqId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResumeMulti = os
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
    type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    }),
  )
  .output(DLQMultipleWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResumeDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/resume/{dlqId}',
    tags: ['DLQ'],
    summary: 'Resume Single ID',
    description:
      'Resume a failed workflow run from the DLQ at the step where it failed, without re-running completed steps.',
    successDescription: 'Workflow resumed successfully',
  })
  .input(type({ dlqId: type('string') }))
  .output(
    type({
      'workflowRunId?': type('string').describe(
        'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
      ),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqResume = os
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
    type({
      'cursor?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'workflowRuns?': type(
        type({
          'workflowRunId?': type('string').describe(
            'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
          ),
          'workflowCreatedAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
            ),
        }),
      )
        .array()
        .describe('Array of resumed workflow runs.'),
      'cursor?': type('string').describe(
        'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestartMulti = os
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
    type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    }),
  )
  .output(DLQMultipleWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestartDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/restart/{dlqId}',
    tags: ['DLQ'],
    summary: 'Restart Single ID',
    description:
      'Restart a failed workflow run from the DLQ. The workflow will start from the beginning.\n\nUnlike resume, which continues from where the workflow failed, restart executes the entire workflow\nfrom the first step. A new workflow run ID is generated and all steps will be executed again.\n',
    successDescription: 'Workflow restarted successfully',
  })
  .input(type({ dlqId: type('string') }))
  .output(
    type({
      'workflowRunId?': type('string').describe(
        'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
      ),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqRestart = os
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
    type({
      'cursor?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': type('string'),
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'workflowRuns?': type(
        type({
          'workflowRunId?': type('string').describe(
            'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
          ),
          'workflowCreatedAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
            ),
        }),
      )
        .array()
        .describe('Array of restarted workflow runs.'),
      'cursor?': type('string').describe(
        'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WorkflowsDlqCallbackDlqId = os
  .route({
    method: 'POST',
    path: '/v2/workflows/dlq/callback/{dlqId}',
    tags: ['DLQ'],
    summary: 'Retry Failure Callback',
    successDescription: 'Failure callback retried successfully',
  })
  .input(type({ dlqId: type('string') }))
  .output(
    type({
      'workflowRunId?': type('string').describe('The ID of the workflow run.'),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WorkflowsDlqCallbackDlqId = os
  .route({
    method: 'DELETE',
    path: '/v2/workflows/dlq/callback/{dlqId}',
    tags: ['DLQ'],
    summary: 'Cancel In-Progress Failure Callback',
    successStatus: 204,
  })
  .input(type({ dlqId: type('string') }))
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
  .output(type(FlowControlKeySchema).array())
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
  .input(type({ flowControlKey: type('string') }))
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
  .input(type({ flowControlKey: type('string') }))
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
  .input(type({ flowControlKey: type('string') }))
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
    type({
      flowControlKey: type('string'),
      'parallelism?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'period?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      flowControlKey: type('string'),
      'parallelism?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ flowControlKey: type('string') }))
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
    type({
      'parallelismMax?': type('number.integer').describe(
        'The configured maximum global parallelism',
      ),
      'parallelismCount?': type('number.integer').describe(
        'The current number of messages running globally in parallel',
      ),
    }),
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
  .input(type({ flowControlKey: type('string') }))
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
  .input(type({ eventId: type('string') }))
  .output(
    type(NotifyResponseSchema)
      .array()
      .describe('Array of notification results, one for each notified waiter.'),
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
  .input(type({ workflowRunId: type('string'), eventId: type('string') }))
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
  .input(type({ eventId: type('string') }))
  .output(
    type(WaiterSchema).array().describe('Array of waiters currently listening for this event.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
