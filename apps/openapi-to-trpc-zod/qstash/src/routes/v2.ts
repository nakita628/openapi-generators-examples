import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ destination: z.string(), body: z.object({}) }))
    .output(
      z.xor([
        PublishResponseSchema.meta({ description: 'Published to a URL destination' }),
        z
          .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
          .meta({
            description:
              'Published to URL Group and created multiple messages for each endpoint the URL Group',
          }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EnqueueQueueNameDestination: t.procedure
    .input(z.object({ queueName: z.string(), destination: z.string(), body: z.object({}) }))
    .output(
      z.xor([
        PublishResponseSchema.meta({ description: 'Enqueued a message to a URL destination' }),
        z
          .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
          .meta({
            description:
              'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
          }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Batch: t.procedure
    .input(
      z.array(
        z.object({
          destination: z
            .string()
            .meta({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
          body: z
            .string()
            .meta({ description: 'The raw request message passed to the endpoints as is' })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description:
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
            })
            .exactOptional(),
          queue: z
            .string()
            .meta({ description: 'Queue name to enqueue the message to if desired.' })
            .exactOptional(),
        }),
      ),
    )
    .output(z.array(PublishResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MessagesMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2MessagesMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(
      z.object({
        cancelled: z
          .int()
          .meta({ description: 'Number of messages cancelled. Always `1`.' })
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
  deleteV2Messages: t.procedure
    .input(
      z.object({
        messageIds: z.array(z.string()).exactOptional(),
        topicName: z.array(z.string()).exactOptional(),
        queueName: z.array(z.string()).exactOptional(),
        url: z.array(z.string()).exactOptional(),
        host: z.array(z.string()).exactOptional(),
        path: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
        fromDate: z.int().exactOptional(),
        toDate: z.int().exactOptional(),
        scheduleId: z.array(z.string()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        callerIP: z.array(z.string()).exactOptional(),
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
              'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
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
  getV2BulkActions: t.procedure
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
  getV2BulkActionsActionId: t.procedure
    .input(z.object({ actionId: z.string() }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Queues: t.procedure.output(z.array(QueueSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Queues: t.procedure
    .input(
      z.object({
        queueName: z.string().meta({ description: 'The name of the queue' }),
        parallelism: z
          .int()
          .min(1)
          .default(1)
          .meta({
            description:
              'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QueuesQueueName: t.procedure
    .input(z.object({ queueName: z.string() }))
    .output(QueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QueuesQueueName: t.procedure.input(z.object({ queueName: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2QueuesQueueNamePause: t.procedure
    .input(z.object({ queueName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QueuesQueueNameResume: t.procedure
    .input(z.object({ queueName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesDestination: t.procedure
    .input(z.object({ destination: z.string(), body: z.object({}) }))
    .output(
      z.object({
        scheduleId: z
          .string()
          .meta({ description: 'Unique identifier for the schedule' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure.output(z.array(ScheduleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SchedulesScheduleId: t.procedure
    .input(z.object({ scheduleId: z.string() }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(z.object({ scheduleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdPause: t.procedure
    .input(z.object({ scheduleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdResume: t.procedure
    .input(z.object({ scheduleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Topics: t.procedure.output(z.array(URLGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2TopicsUrlGroupName: t.procedure
    .input(z.object({ urlGroupName: z.string() }))
    .output(URLGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupName: t.procedure
    .input(z.object({ urlGroupName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      z.object({
        urlGroupName: z.string(),
        endpoints: z.array(
          z.object({
            url: z.string().meta({ description: 'The URL of the endpoint' }),
            name: z
              .string()
              .meta({ description: 'Optional name for the endpoint' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      z.object({
        urlGroupName: z.string(),
        endpoints: z
          .array(EndpointSchema)
          .meta({
            description:
              'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Dlq: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z.array(z.string()).exactOptional(),
        topicName: z.array(z.string()).exactOptional(),
        scheduleId: z.array(z.string()).exactOptional(),
        queueName: z.array(z.string()).exactOptional(),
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
        responseStatus: z.array(z.int()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        count: z.int().max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({
            description:
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
          })
          .exactOptional(),
        messages: z.array(DLQMessageSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Dlq: t.procedure
    .input(
      z.object({
        dlqIds: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z.array(z.string()).exactOptional(),
        topicName: z.array(z.string()).exactOptional(),
        scheduleId: z.array(z.string()).exactOptional(),
        queueName: z.array(z.string()).exactOptional(),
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
        responseStatus: z.array(z.int()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
        count: z.int().max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({
            description:
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
          })
          .exactOptional(),
        deleted: z
          .int()
          .meta({ description: 'The number of messages that were deleted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DlqDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(DLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DlqDlqId: t.procedure.input(z.object({ dlqId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2DlqRetryDlqId: t.procedure
    .input(z.object({ dlqId: z.string() }))
    .output(PublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DlqRetry: t.procedure
    .input(
      z.object({
        dlqIds: z.array(z.string()).exactOptional(),
        messageId: z.string().exactOptional(),
        url: z.array(z.string()).exactOptional(),
        topicName: z.array(z.string()).exactOptional(),
        scheduleId: z.array(z.string()).exactOptional(),
        queueName: z.array(z.string()).exactOptional(),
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
        responseStatus: z.array(z.int()).exactOptional(),
        callerIp: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        flowControlKey: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({
            description:
              'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
          })
          .exactOptional(),
        responses: z.array(PublishResponseSchema).exactOptional(),
      }),
    )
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
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Logs: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        state: z
          .enum([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ])
          .exactOptional(),
        url: z.string().exactOptional(),
        topicName: z.string().exactOptional(),
        scheduleId: z.string().exactOptional(),
        queueName: z.string().exactOptional(),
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
        count: z.int().max(100).default(100).exactOptional(),
        label: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .string()
          .meta({
            description:
              'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
          })
          .exactOptional(),
        logs: z.array(LogEntrySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
