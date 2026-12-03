import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destination: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          PublishResponseSchema.annotate({ description: 'Published to a URL destination' }),
          Schema.Struct({
            messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
          }).annotate({
            description:
              'Published to URL Group and created multiple messages for each endpoint the URL Group',
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EnqueueQueueNameDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String,
          destination: Schema.String,
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          PublishResponseSchema.annotate({
            description: 'Enqueued a message to a URL destination',
          }),
          Schema.Struct({
            messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
          }).annotate({
            description:
              'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Batch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            destination: Schema.String.annotate({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The raw request message passed to the endpoints as is',
              }),
            ),
            headers: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description:
                  'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              }),
            ),
            queue: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Queue name to enqueue the message to if desired.',
              }),
            ),
          }),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PublishResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MessagesMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2MessagesMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of messages cancelled. Always `1`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Messages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.String)),
          topicName: Schema.optionalKey(Schema.Array(Schema.String)),
          queueName: Schema.optionalKey(Schema.Array(Schema.String)),
          url: Schema.optionalKey(Schema.Array(Schema.String)),
          host: Schema.optionalKey(Schema.Array(Schema.String)),
          path: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
          fromDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          toDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          scheduleId: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIP: Schema.optionalKey(Schema.Array(Schema.String)),
          async: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
            }),
          ),
          actionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BulkActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          state: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'FINISHED'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bulkActions: Schema.optionalKey(Schema.Array(BulkActionSchema)),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BulkActionsActionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BulkActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Queues: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Queues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String.annotate({ description: 'The name of the queue' }),
          parallelism: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QueuesQueueName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .output(Schema.toStandardSchemaV1(QueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QueuesQueueName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QueuesQueueNamePause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QueuesQueueNameResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destination: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier for the schedule' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SchedulesScheduleIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Topics: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(URLGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TopicsUrlGroupName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })))
    .output(Schema.toStandardSchemaV1(URLGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          urlGroupName: Schema.String,
          endpoints: Schema.Array(
            Schema.Struct({
              url: Schema.String.annotate({ description: 'The URL of the endpoint' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Optional name for the endpoint' }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          urlGroupName: Schema.String,
          endpoints: Schema.Array(EndpointSchema).annotate({
            description:
              'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Dlq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.Array(Schema.String)),
          topicName: Schema.optionalKey(Schema.Array(Schema.String)),
          scheduleId: Schema.optionalKey(Schema.Array(Schema.String)),
          queueName: Schema.optionalKey(Schema.Array(Schema.String)),
          fromDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          toDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          responseStatus: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            }),
          ),
          messages: Schema.optionalKey(Schema.Array(DLQMessageSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Dlq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.Array(Schema.String)),
          topicName: Schema.optionalKey(Schema.Array(Schema.String)),
          scheduleId: Schema.optionalKey(Schema.Array(Schema.String)),
          queueName: Schema.optionalKey(Schema.Array(Schema.String)),
          fromDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          toDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          responseStatus: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of messages that were deleted.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DlqDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DLQMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DlqDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DlqRetryDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublishResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DlqRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(Schema.Array(Schema.String)),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.Array(Schema.String)),
          topicName: Schema.optionalKey(Schema.Array(Schema.String)),
          scheduleId: Schema.optionalKey(Schema.Array(Schema.String)),
          queueName: Schema.optionalKey(Schema.Array(Schema.String)),
          fromDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          toDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          responseStatus: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
            }),
          ),
          responses: Schema.optionalKey(Schema.Array(PublishResponseSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControl: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FlowControlKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlowControlKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowControlKey: Schema.String,
          parallelism: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowControlKey: Schema.String,
          parallelism: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parallelismMax: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The configured maximum global parallelism',
            }),
          ),
          parallelismCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The current number of messages running globally in parallel',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(Schema.toStandardSchemaV1(SigningKeysSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2KeysRotate: t.procedure
    .output(Schema.toStandardSchemaV1(SigningKeysSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Logs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(Schema.String),
          topicName: Schema.optionalKey(Schema.String),
          scheduleId: Schema.optionalKey(Schema.String),
          queueName: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          toDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
            }),
          ),
          logs: Schema.optionalKey(Schema.Array(LogEntrySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
