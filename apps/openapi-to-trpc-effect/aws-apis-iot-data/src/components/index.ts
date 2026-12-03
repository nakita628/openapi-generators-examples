import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const JsonDocumentSchema = Schema.String

export type JsonDocumentSchema = Schema.Schema.Type<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = Schema.Struct({
  payload: (() => {
    const M0 = JsonDocumentSchema
    const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The output from the DeleteThingShadow operation.' })

export type DeleteThingShadowResponseSchema = Schema.Schema.Type<
  typeof DeleteThingShadowResponseSchema
>

export const ResourceNotFoundExceptionSchema = Schema.Unknown

export type ResourceNotFoundExceptionSchema = Schema.Schema.Type<
  typeof ResourceNotFoundExceptionSchema
>

export const InvalidRequestExceptionSchema = Schema.Unknown

export type InvalidRequestExceptionSchema = Schema.Schema.Type<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown

export type ThrottlingExceptionSchema = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = Schema.Unknown

export type UnauthorizedExceptionSchema = Schema.Schema.Type<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = Schema.Unknown

export type ServiceUnavailableExceptionSchema = Schema.Schema.Type<
  typeof ServiceUnavailableExceptionSchema
>

export const InternalFailureExceptionSchema = Schema.Unknown

export type InternalFailureExceptionSchema = Schema.Schema.Type<
  typeof InternalFailureExceptionSchema
>

export const MethodNotAllowedExceptionSchema = Schema.Unknown

export type MethodNotAllowedExceptionSchema = Schema.Schema.Type<
  typeof MethodNotAllowedExceptionSchema
>

export const UnsupportedDocumentEncodingExceptionSchema = Schema.Unknown

export type UnsupportedDocumentEncodingExceptionSchema = Schema.Schema.Type<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = Schema.String

export type TopicSchema = Schema.Schema.Type<typeof TopicSchema>

export const PayloadSchema = Schema.String

export type PayloadSchema = Schema.Schema.Type<typeof PayloadSchema>

export const QosSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
)

export type QosSchema = Schema.Schema.Type<typeof QosSchema>

export const TimestampSchema = Schema.Number.check(Schema.isInt())

export type TimestampSchema = Schema.Schema.Type<typeof TimestampSchema>

export const UserPropertiesBlobSchema = Schema.String

export type UserPropertiesBlobSchema = Schema.Schema.Type<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = Schema.Struct({
  topic: Schema.optionalKey(
    (() => {
      const M0 = TopicSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The topic name to which the retained message was published.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  payload: Schema.optionalKey(
    (() => {
      const M0 = PayloadSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Base64-encoded message payload of the retained message body.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  qos: Schema.optionalKey(
    (() => {
      const M0 = QosSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The quality of service (QoS) level used to publish the retained message.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  lastModifiedTime: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  userProperties: Schema.optionalKey(
    (() => {
      const M0 = UserPropertiesBlobSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The output from the GetRetainedMessage operation.' })

export type GetRetainedMessageResponseSchema = Schema.Schema.Type<
  typeof GetRetainedMessageResponseSchema
>

export const GetThingShadowResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = JsonDocumentSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The output from the GetThingShadow operation.' })

export type GetThingShadowResponseSchema = Schema.Schema.Type<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9:_-]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type ShadowNameSchema = Schema.Schema.Type<typeof ShadowNameSchema>

export const NamedShadowListSchema = Schema.Array(ShadowNameSchema)

export type NamedShadowListSchema = Schema.Schema.Type<typeof NamedShadowListSchema>

export const NextTokenSchema = Schema.String

export type NextTokenSchema = Schema.Schema.Type<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    (() => {
      const M0 = NamedShadowListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The list of shadows for the specified thing.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  timestamp: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Epoch date and time the response was generated by IoT.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ListNamedShadowsForThingResponseSchema = Schema.Schema.Type<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = Schema.Number.check(Schema.isInt())

export type PayloadSizeSchema = Schema.Schema.Type<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = Schema.Struct({
  topic: Schema.optionalKey(
    (() => {
      const M0 = TopicSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The topic name to which the retained message was published.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  payloadSize: Schema.optionalKey(
    (() => {
      const M0 = PayloadSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: "The size of the retained message's payload in bytes.",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  qos: Schema.optionalKey(
    (() => {
      const M0 = QosSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The quality of service (QoS) level used to publish the retained message.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  lastModifiedTime: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a single retained message.' })

export type RetainedMessageSummarySchema = Schema.Schema.Type<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = Schema.Array(RetainedMessageSummarySchema)

export type RetainedMessageListSchema = Schema.Schema.Type<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = Schema.Struct({
  retainedTopics: Schema.optionalKey(
    (() => {
      const M0 = RetainedMessageListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token for the next set of results, or null if there are no additional results.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ListRetainedMessagesResponseSchema = Schema.Schema.Type<
  typeof ListRetainedMessagesResponseSchema
>

export const UpdateThingShadowResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = JsonDocumentSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The output from the UpdateThingShadow operation.' })

export type UpdateThingShadowResponseSchema = Schema.Schema.Type<
  typeof UpdateThingShadowResponseSchema
>

export const ConflictExceptionSchema = Schema.Unknown

export type ConflictExceptionSchema = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = Schema.Unknown

export type RequestEntityTooLargeExceptionSchema = Schema.Schema.Type<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = Schema.String

export type ContentTypeSchema = Schema.Schema.Type<typeof ContentTypeSchema>

export const CorrelationDataSchema = Schema.String

export type CorrelationDataSchema = Schema.Schema.Type<typeof CorrelationDataSchema>

export const ThingNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9:_-]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type ThingNameSchema = Schema.Schema.Type<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = Schema.Struct({}).annotate({
  description: 'The input for the DeleteThingShadow operation.',
})

export type DeleteThingShadowRequestSchema = Schema.Schema.Type<
  typeof DeleteThingShadowRequestSchema
>

export const GetRetainedMessageRequestSchema = Schema.Struct({}).annotate({
  description: 'The input for the GetRetainedMessage operation.',
})

export type GetRetainedMessageRequestSchema = Schema.Schema.Type<
  typeof GetRetainedMessageRequestSchema
>

export const GetThingShadowRequestSchema = Schema.Struct({}).annotate({
  description: 'The input for the GetThingShadow operation.',
})

export type GetThingShadowRequestSchema = Schema.Schema.Type<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)

export type PageSizeSchema = Schema.Schema.Type<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = Schema.Struct({})

export type ListNamedShadowsForThingRequestSchema = Schema.Schema.Type<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(200),
)

export type MaxResultsSchema = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = Schema.Struct({})

export type ListRetainedMessagesRequestSchema = Schema.Schema.Type<
  typeof ListRetainedMessagesRequestSchema
>

export const MessageExpirySchema = Schema.Number.check(Schema.isInt())

export type MessageExpirySchema = Schema.Schema.Type<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = Schema.Literals(['UNSPECIFIED_BYTES', 'UTF8_DATA'])

export type PayloadFormatIndicatorSchema = Schema.Schema.Type<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = Schema.Boolean

export type RetainSchema = Schema.Schema.Type<typeof RetainSchema>

export const UserPropertiesSchema = Schema.String

export type UserPropertiesSchema = Schema.Schema.Type<typeof UserPropertiesSchema>

export const ResponseTopicSchema = Schema.String

export type ResponseTopicSchema = Schema.Schema.Type<typeof ResponseTopicSchema>

export const PublishRequestSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = PayloadSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The input for the Publish operation.' })

export type PublishRequestSchema = Schema.Schema.Type<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = Schema.Struct({
  payload: (() => {
    const M0 = JsonDocumentSchema
    const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The input for the UpdateThingShadow operation.' })

export type UpdateThingShadowRequestSchema = Schema.Schema.Type<
  typeof UpdateThingShadowRequestSchema
>
