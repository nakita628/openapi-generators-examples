import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BulkActionSchema,
  DLQMessageSchema,
  EndpointSchema,
  FlowControlKeySchema,
  LogEntrySchema,
  MessageSchema,
  PublishResponseSchema,
  PublishToUrlGroupResponseSchema,
  QueueSchema,
  ScheduleSchema,
  SigningKeysSchema,
  URLGroupSchema,
} from '../components'

export const postV2PublishDestination = os
  .route({
    method: 'POST',
    path: '/v2/publish/{destination}',
    tags: ['Messages'],
    summary: 'Publish a Message',
    description: 'Publish a message to the specified destination',
    successDescription: 'Message(s) published successfully',
  })
  .input(type({ destination: type('string') }))
  .output(
    type(PublishResponseSchema.describe('Published to a URL destination')).or(
      type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
        'Published to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EnqueueQueueNameDestination = os
  .route({
    method: 'POST',
    path: '/v2/enqueue/{queueName}/{destination}',
    tags: ['Messages'],
    summary: 'Enqueue a Message',
    description: 'Enqueue a message to the specified queue',
    successDescription: 'Message(s) enqueued successfully',
  })
  .input(type({ queueName: type('string'), destination: type('string') }))
  .output(
    type(PublishResponseSchema.describe('Enqueued a message to a URL destination')).or(
      type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
        'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Batch = os
  .route({
    method: 'POST',
    path: '/v2/batch',
    tags: ['Messages'],
    summary: 'Batch Messages',
    description: 'Send multiple messages in a single request',
    successDescription: 'Messages published successfully',
  })
  .input(
    type(
      type({
        destination: type('string').describe(
          'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
        ),
        'body?': type('string').describe('The raw request message passed to the endpoints as is'),
        'headers?': type({ '[string]': 'string' }).describe(
          'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
        ),
        'queue?': type('string').describe('Queue name to enqueue the message to if desired.'),
      }),
    ).array(),
  )
  .output(type(PublishResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2MessagesMessageId = os
  .route({
    method: 'GET',
    path: '/v2/messages/{messageId}',
    tags: ['Messages'],
    summary: 'Get a Message',
    description: 'Retrieve details of a specific message',
    successDescription: 'Message details',
  })
  .input(type({ messageId: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2MessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/v2/messages/{messageId}',
    tags: ['Messages'],
    summary: 'Cancel a Message',
    description: 'Cancel a pending message',
    successStatus: 202,
    successDescription: 'Message canceled successfully',
  })
  .input(type({ messageId: type('string') }))
  .output(
    type({
      'cancelled?': type('number.integer').describe('Number of messages cancelled. Always `1`.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2MessagesMessageIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/messages/{messageId}/retry',
    tags: ['Messages'],
    summary: 'Retry a Message Now',
    description: 'Deliver a delayed message, or a message waiting for its next retry, immediately',
    successDescription: 'The message is rescheduled for immediate delivery.',
  })
  .input(type({ messageId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Messages = os
  .route({
    method: 'DELETE',
    path: '/v2/messages',
    tags: ['Messages'],
    summary: 'Bulk Cancel Messages',
    description: 'Delete all pending messages',
    successStatus: 202,
    successDescription: 'Messages cancelled, or the bulk action is created when `async=true`.',
  })
  .input(
    type({
      'messageIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'topicName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queueName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'url?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'host?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fromDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scheduleId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIP?': type('unknown')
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
        'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
      ),
      'actionId?': type('string').describe(
        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BulkActions = os
  .route({
    method: 'GET',
    path: '/v2/bulkActions',
    tags: ['Bulk Actions'],
    summary: 'List Bulk Actions',
    description: 'List the bulk actions created by filter-based message cancels',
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

export const getV2BulkActionsActionId = os
  .route({
    method: 'GET',
    path: '/v2/bulkActions/{actionId}',
    tags: ['Bulk Actions'],
    summary: 'Get a Bulk Action',
    description: 'Retrieve the details and progress of a bulk action',
    successDescription: 'Bulk action details',
  })
  .input(type({ actionId: type('string') }))
  .output(BulkActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Queues = os
  .route({
    method: 'GET',
    path: '/v2/queues',
    tags: ['Queues'],
    summary: 'List Queues',
    description: 'List all your queues',
    successDescription: 'List of queues',
  })
  .output(type(QueueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Queues = os
  .route({
    method: 'POST',
    path: '/v2/queues',
    tags: ['Queues'],
    summary: 'Upsert a Queue',
    description: 'Updates or creates a queue',
    successDescription: 'Queue created or updated successfully',
  })
  .input(
    type({
      queueName: type('string').describe('The name of the queue'),
      parallelism: type('number.integer >= 1').describe(
        'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QueuesQueueName = os
  .route({
    method: 'GET',
    path: '/v2/queues/{queueName}',
    tags: ['Queues'],
    summary: 'Get a Queue',
    description: 'Get details of a specific queue',
  })
  .input(type({ queueName: type('string') }))
  .output(QueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2QueuesQueueName = os
  .route({
    method: 'DELETE',
    path: '/v2/queues/{queueName}',
    tags: ['Queues'],
    summary: 'Delete a queue',
    description: 'Deletes a queue',
    successDescription: 'Queue deleted successfully',
  })
  .input(type({ queueName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QueuesQueueNamePause = os
  .route({
    method: 'POST',
    path: '/v2/queues/{queueName}/pause',
    tags: ['Queues'],
    summary: 'Pause Queue',
    description: 'Pause a queue to stop the delivery of enqueued messages',
    successDescription: 'Queue paused successfully',
  })
  .input(type({ queueName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QueuesQueueNameResume = os
  .route({
    method: 'POST',
    path: '/v2/queues/{queueName}/resume',
    tags: ['Queues'],
    summary: 'Resume Queue',
    description: 'Resumes a queue to starts the delivery of enqueued messages',
    successDescription: 'Queue resumed successfully',
  })
  .input(type({ queueName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SchedulesDestination = os
  .route({
    method: 'POST',
    path: '/v2/schedules/{destination}',
    tags: ['Schedules'],
    summary: 'Create a Schedule',
    description: 'Create a schedule to send messages periodically',
    successDescription: 'Schedule created successfully',
  })
  .input(type({ destination: type('string') }))
  .output(type({ 'scheduleId?': type('string').describe('Unique identifier for the schedule') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Schedules = os
  .route({
    method: 'GET',
    path: '/v2/schedules',
    tags: ['Schedules'],
    summary: 'List schedules',
    description: 'List all schedules',
    successDescription: 'List of schedules',
  })
  .output(type(ScheduleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/v2/schedules/{scheduleId}',
    tags: ['Schedules'],
    summary: 'Get a Schedule',
    description: 'Get details of a specific schedule',
  })
  .input(type({ scheduleId: type('string') }))
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SchedulesScheduleId = os
  .route({
    method: 'DELETE',
    path: '/v2/schedules/{scheduleId}',
    tags: ['Schedules'],
    summary: 'Delete a Schedule',
    description: 'Delete a schedule',
    successDescription: 'Schedule deleted successfully',
  })
  .input(type({ scheduleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SchedulesScheduleIdPause = os
  .route({
    method: 'POST',
    path: '/v2/schedules/{scheduleId}/pause',
    tags: ['Schedules'],
    summary: 'Pause a Schedule',
    description: 'Pause a Schedule',
    successDescription: 'Schedule paused successfully',
  })
  .input(type({ scheduleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SchedulesScheduleIdResume = os
  .route({
    method: 'POST',
    path: '/v2/schedules/{scheduleId}/resume',
    tags: ['Schedules'],
    summary: 'Resume a Schedule',
    description: 'Resume a paused Schedule',
    successDescription: 'Schedule resumed successfully',
  })
  .input(type({ scheduleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Topics = os
  .route({
    method: 'GET',
    path: '/v2/topics',
    tags: ['URL Groups'],
    summary: 'List URL Groups',
    description: 'List all your URL Groups',
  })
  .output(type(URLGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TopicsUrlGroupName = os
  .route({
    method: 'GET',
    path: '/v2/topics/{urlGroupName}',
    tags: ['URL Groups'],
    summary: 'Get a URL Group',
    description: 'Retrieve details of a specific URL Group',
  })
  .input(type({ urlGroupName: type('string') }))
  .output(URLGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2TopicsUrlGroupName = os
  .route({
    method: 'DELETE',
    path: '/v2/topics/{urlGroupName}',
    tags: ['URL Groups'],
    summary: 'Delete a URL Group',
    description: 'Delete a topic and all its endpoints',
    successDescription: 'URL Group deleted successfully',
  })
  .input(type({ urlGroupName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TopicsUrlGroupNameEndpoints = os
  .route({
    method: 'POST',
    path: '/v2/topics/{urlGroupName}/endpoints',
    tags: ['URL Groups'],
    summary: 'Upsert URL Group and Endpoint',
    description: 'Add an endpoint to a URL Group',
    successDescription: 'Endpoint(s) added successfully',
  })
  .input(
    type({
      urlGroupName: type('string'),
      endpoints: type(
        type({
          url: type('string').describe('The URL of the endpoint'),
          'name?': type('string').describe('Optional name for the endpoint'),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2TopicsUrlGroupNameEndpoints = os
  .route({
    method: 'DELETE',
    path: '/v2/topics/{urlGroupName}/endpoints',
    tags: ['URL Groups'],
    summary: 'Remove Endpoints',
    description: 'Remove one or more endpoints from a URL Group',
    successDescription: 'Endpoint(s) removed successfully',
  })
  .input(
    type({
      urlGroupName: type('string'),
      endpoints: type(EndpointSchema)
        .array()
        .describe(
          'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Dlq = os
  .route({
    method: 'GET',
    path: '/v2/dlq',
    tags: ['DLQ'],
    summary: 'List DLQ messages',
    description: 'List and paginate through all messages currently in the DLQ',
    successDescription: 'List of DLQ messages',
  })
  .input(
    type({
      'cursor?': type('string'),
      'messageId?': type('string'),
      'url?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'topicName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'scheduleId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queueName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'responseStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    }),
  )
  .output(
    type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'messages?': type(DLQMessageSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Dlq = os
  .route({
    method: 'DELETE',
    path: '/v2/dlq',
    tags: ['DLQ'],
    summary: 'Bulk Delete DLQ messages',
    description: 'Delete multiple messages from the DLQ',
    successDescription: 'DLQ messages deleted successfully',
  })
  .input(
    type({
      'dlqIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string'),
      'messageId?': type('string'),
      'url?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'topicName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'scheduleId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queueName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'responseStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    }),
  )
  .output(
    type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'deleted?': type('number.integer').describe('The number of messages that were deleted.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DlqDlqId = os
  .route({
    method: 'GET',
    path: '/v2/dlq/{dlqId}',
    tags: ['DLQ'],
    summary: 'Get a DLQ message',
    description: 'Get a specific message from the DLQ',
    successDescription: 'DLQ message details',
  })
  .input(type({ dlqId: type('string') }))
  .output(DLQMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2DlqDlqId = os
  .route({
    method: 'DELETE',
    path: '/v2/dlq/{dlqId}',
    tags: ['DLQ'],
    summary: 'Delete a DLQ message',
    description: 'Manually remove a message from the DLQ',
    successDescription: 'Message deleted successfully',
  })
  .input(type({ dlqId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DlqRetryDlqId = os
  .route({
    method: 'POST',
    path: '/v2/dlq/retry/{dlqId}',
    tags: ['DLQ'],
    summary: 'Retry a DLQ message',
    description: 'Retry delivery of a message from the DLQ',
    successStatus: 201,
    successDescription: 'Message retry initiated successfully',
  })
  .input(type({ dlqId: type('string') }))
  .output(PublishResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DlqRetry = os
  .route({
    method: 'POST',
    path: '/v2/dlq/retry',
    tags: ['DLQ'],
    summary: 'Bulk Retry DLQ messages',
    description: 'Retry delivery of multiple messages from the DLQ',
    successStatus: 201,
    successDescription: 'Messages retry initiated successfully',
  })
  .input(
    type({
      'dlqIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'messageId?': type('string'),
      'url?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'topicName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'scheduleId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queueName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'responseStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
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
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'responses?': type(PublishResponseSchema).array(),
    }),
  )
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

export const getV2Logs = os
  .route({
    method: 'GET',
    path: '/v2/logs',
    tags: ['Logs'],
    summary: 'List Logs',
    description: 'Paginate through logs of published messages',
    successDescription: 'List of logs',
  })
  .input(
    type({
      'cursor?': type('string'),
      'messageId?': type('string'),
      'state?': type(
        "'CREATED' | 'ACTIVE' | 'RETRY' | 'ERROR' | 'IN_PROGRESS' | 'DELIVERED' | 'CANCEL_REQUESTED' | 'CANCELLED'",
      ),
      'url?': type('string'),
      'topicName?': type('string'),
      'scheduleId?': type('string'),
      'queueName?': type('string'),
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
        .to('number.integer <= 100'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
      ),
      'logs?': type(LogEntrySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
