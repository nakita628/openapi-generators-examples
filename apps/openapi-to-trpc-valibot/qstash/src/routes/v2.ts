import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v2Router = t.router({
  postV2PublishDestination: t.procedure
    .input(v.object({ destination: v.string(), body: v.object({}) }))
    .output(
      v.union([
        v.pipe(PublishResponseSchema, v.description('Published to a URL destination')),
        v.pipe(
          v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
          v.description(
            'Published to URL Group and created multiple messages for each endpoint the URL Group',
          ),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EnqueueQueueNameDestination: t.procedure
    .input(v.object({ queueName: v.string(), destination: v.string(), body: v.object({}) }))
    .output(
      v.union([
        v.pipe(PublishResponseSchema, v.description('Enqueued a message to a URL destination')),
        v.pipe(
          v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
          v.description(
            'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
          ),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Batch: t.procedure
    .input(
      v.array(
        v.object({
          destination: v.pipe(
            v.string(),
            v.description(
              'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            ),
          ),
          body: v.optional(
            v.pipe(
              v.string(),
              v.description('The raw request message passed to the endpoints as is'),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              ),
            ),
          ),
          queue: v.optional(
            v.pipe(v.string(), v.description('Queue name to enqueue the message to if desired.')),
          ),
        }),
      ),
    )
    .output(v.array(PublishResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MessagesMessageId: t.procedure
    .input(v.object({ messageId: v.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2MessagesMessageId: t.procedure
    .input(v.object({ messageId: v.string() }))
    .output(
      v.partial(
        v.object({
          cancelled: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of messages cancelled. Always `1`.'),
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
  deleteV2Messages: t.procedure
    .input(
      v.object({
        messageIds: v.optional(v.array(v.string())),
        topicName: v.optional(v.array(v.string())),
        queueName: v.optional(v.array(v.string())),
        url: v.optional(v.array(v.string())),
        host: v.optional(v.array(v.string())),
        path: v.optional(v.array(v.string())),
        label: v.optional(v.array(v.string())),
        flowControlKey: v.optional(v.array(v.string())),
        fromDate: v.optional(v.pipe(v.number(), v.integer())),
        toDate: v.optional(v.pipe(v.number(), v.integer())),
        scheduleId: v.optional(v.array(v.string())),
        callerIp: v.optional(v.array(v.string())),
        callerIP: v.optional(v.array(v.string())),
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
              'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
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
  getV2BulkActions: t.procedure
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
  getV2BulkActionsActionId: t.procedure
    .input(v.object({ actionId: v.string() }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Queues: t.procedure.output(v.array(QueueSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Queues: t.procedure
    .input(
      v.object({
        queueName: v.pipe(v.string(), v.description('The name of the queue')),
        parallelism: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description(
            'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QueuesQueueName: t.procedure
    .input(v.object({ queueName: v.string() }))
    .output(QueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QueuesQueueName: t.procedure.input(v.object({ queueName: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2QueuesQueueNamePause: t.procedure
    .input(v.object({ queueName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QueuesQueueNameResume: t.procedure
    .input(v.object({ queueName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesDestination: t.procedure
    .input(v.object({ destination: v.string(), body: v.object({}) }))
    .output(
      v.partial(
        v.object({
          scheduleId: v.pipe(v.string(), v.description('Unique identifier for the schedule')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure.output(v.array(ScheduleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SchedulesScheduleId: t.procedure
    .input(v.object({ scheduleId: v.string() }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(v.object({ scheduleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdPause: t.procedure
    .input(v.object({ scheduleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdResume: t.procedure
    .input(v.object({ scheduleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Topics: t.procedure.output(v.array(URLGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2TopicsUrlGroupName: t.procedure
    .input(v.object({ urlGroupName: v.string() }))
    .output(URLGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupName: t.procedure
    .input(v.object({ urlGroupName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      v.object({
        urlGroupName: v.string(),
        endpoints: v.array(
          v.object({
            url: v.pipe(v.string(), v.description('The URL of the endpoint')),
            name: v.optional(v.pipe(v.string(), v.description('Optional name for the endpoint'))),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      v.object({
        urlGroupName: v.string(),
        endpoints: v.pipe(
          v.array(EndpointSchema),
          v.description(
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Dlq: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(v.array(v.string())),
        topicName: v.optional(v.array(v.string())),
        scheduleId: v.optional(v.array(v.string())),
        queueName: v.optional(v.array(v.string())),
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
        responseStatus: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        callerIp: v.optional(v.array(v.string())),
        label: v.optional(v.array(v.string())),
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            ),
          ),
          messages: v.array(DLQMessageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Dlq: t.procedure
    .input(
      v.object({
        dlqIds: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(v.array(v.string())),
        topicName: v.optional(v.array(v.string())),
        scheduleId: v.optional(v.array(v.string())),
        queueName: v.optional(v.array(v.string())),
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
        responseStatus: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        callerIp: v.optional(v.array(v.string())),
        label: v.optional(v.array(v.string())),
        flowControlKey: v.optional(v.array(v.string())),
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            ),
          ),
          deleted: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of messages that were deleted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DlqDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(DLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DlqDlqId: t.procedure.input(v.object({ dlqId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2DlqRetryDlqId: t.procedure
    .input(v.object({ dlqId: v.string() }))
    .output(PublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DlqRetry: t.procedure
    .input(
      v.partial(
        v.object({
          dlqIds: v.array(v.string()),
          messageId: v.string(),
          url: v.array(v.string()),
          topicName: v.array(v.string()),
          scheduleId: v.array(v.string()),
          queueName: v.array(v.string()),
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
          responseStatus: v.array(v.pipe(v.number(), v.integer())),
          callerIp: v.array(v.string()),
          label: v.array(v.string()),
          flowControlKey: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            ),
          ),
          responses: v.array(PublishResponseSchema),
        }),
      ),
    )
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
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Logs: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ]),
        ),
        url: v.optional(v.string()),
        topicName: v.optional(v.string()),
        scheduleId: v.optional(v.string()),
        queueName: v.optional(v.string()),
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
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
        label: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
            ),
          ),
          logs: v.array(LogEntrySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
