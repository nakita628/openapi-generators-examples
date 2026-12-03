import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ChangeMessageVisibilityBatchRequestEntrySchema,
  DeleteMessageBatchRequestEntrySchema,
  MessageAttributeNameSchema,
  MessageAttributeValueSchema,
  MessageSystemAttributeValueSchema,
  QueueAttributeNameSchema,
  SendMessageBatchRequestEntrySchema,
  StringSchema,
  TagKeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountNumberQueueNameActionAddPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Label: Schema.String,
          AWSAccountIds: Schema.Array(
            (() => {
              const M0 = StringSchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          Actions: Schema.Array(
            (() => {
              const M0 = StringSchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('AddPermission'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptHandle: Schema.String,
          VisibilityTimeout: Schema.Number.check(Schema.isInt()),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('ChangeMessageVisibility'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibilityBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Entries: Schema.Array(
            (() => {
              const M0 = ChangeMessageVisibilityBatchRequestEntrySchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('ChangeMessageVisibilityBatch'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptHandle: Schema.String,
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('DeleteMessage'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessageBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Entries: Schema.Array(
            (() => {
              const M0 = DeleteMessageBatchRequestEntrySchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('DeleteMessageBatch'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('DeleteQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionGetQueueAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttributeNames: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = QueueAttributeNameSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('GetQueueAttributes'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListDeadLetterSourceQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('ListDeadLetterSourceQueues'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListQueueTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('ListQueueTags'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionPurgeQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('PurgeQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionReceiveMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttributeNames: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = QueueAttributeNameSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          MessageAttributeNames: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = MessageAttributeNameSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          MaxNumberOfMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          VisibilityTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          WaitTimeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ReceiveRequestAttemptId: Schema.optionalKey(Schema.String),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('ReceiveMessage'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionRemovePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Label: Schema.String,
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('RemovePermission'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MessageBody: Schema.String,
          DelaySeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MessageAttribute: Schema.optionalKey(
            Schema.Record(Schema.String, MessageAttributeValueSchema),
          ),
          MessageSystemAttribute: Schema.optionalKey(
            Schema.Record(Schema.String, MessageSystemAttributeValueSchema),
          ),
          MessageDeduplicationId: Schema.optionalKey(Schema.String),
          MessageGroupId: Schema.optionalKey(Schema.String),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('SendMessage'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessageBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Entries: Schema.Array(
            (() => {
              const M0 = SendMessageBatchRequestEntrySchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('SendMessageBatch'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSetQueueAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.Record(Schema.String, StringSchema),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('SetQueueAttributes'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionTagQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tags: Schema.Record(Schema.String, TagValueSchema),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('TagQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionUntagQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TagKeys: Schema.Array(
            (() => {
              const M0 = TagKeySchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
          AccountNumber: Schema.Number.check(Schema.isInt()),
          QueueName: Schema.String,
          Action: Schema.Literal('UntagQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
