import { Effect, Schema, SchemaTransformation } from 'effect'

export const EndpointCreatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointCreatedEventDataSchema = Schema.Schema.Type<
  typeof EndpointCreatedEventDataSchema
>

export const EndpointCreatedEventSchema = Schema.Struct({
  data: EndpointCreatedEventDataSchema,
  type: Schema.Literal('endpoint.created').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.created')),
  ),
}).annotate({ description: 'Sent when an endpoint is created.' })

export type EndpointCreatedEventSchema = Schema.Schema.Type<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointDeletedEventDataSchema = Schema.Schema.Type<
  typeof EndpointDeletedEventDataSchema
>

export const EndpointDeletedEventSchema = Schema.Struct({
  data: EndpointDeletedEventDataSchema,
  type: Schema.Literal('endpoint.deleted').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.deleted')),
  ),
}).annotate({ description: 'Sent when an endpoint is deleted.' })

export type EndpointDeletedEventSchema = Schema.Schema.Type<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
  failSince: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
})

export type EndpointDisabledEventDataSchema = Schema.Schema.Type<
  typeof EndpointDisabledEventDataSchema
>

export const EndpointDisabledEventSchema = Schema.Struct({
  data: EndpointDisabledEventDataSchema,
  type: Schema.Literal('endpoint.disabled').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.disabled')),
  ),
}).annotate({
  description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
})

export type EndpointDisabledEventSchema = Schema.Schema.Type<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointUpdatedEventDataSchema = Schema.Schema.Type<
  typeof EndpointUpdatedEventDataSchema
>

export const EndpointUpdatedEventSchema = Schema.Struct({
  data: EndpointUpdatedEventDataSchema,
  type: Schema.Literal('endpoint.updated').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.updated')),
  ),
}).annotate({ description: 'Sent when an endpoint is updated.' })

export type EndpointUpdatedEventSchema = Schema.Schema.Type<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttempetLastSchema = Schema.Schema.Type<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptExhaustedEventDataSchema = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = Schema.Struct({
  data: MessageAttemptExhaustedEventDataSchema,
  type: Schema.Literal('message.attempt.exhausted').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.exhausted')),
  ),
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
})

export type MessageAttemptExhaustedEventSchema = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventSchema
>

export const MessageAttemptFailingEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptFailingEventDataSchema = Schema.Schema.Type<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = Schema.Struct({
  data: MessageAttemptFailingEventDataSchema,
  type: Schema.Literal('message.attempt.failing').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.failing')),
  ),
}).annotate({
  description:
    "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
})

export type MessageAttemptFailingEventSchema = Schema.Schema.Type<
  typeof MessageAttemptFailingEventSchema
>

export const MessageAttemptRecoveredEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptRecoveredEventDataSchema = Schema.Schema.Type<
  typeof MessageAttemptRecoveredEventDataSchema
>

export const MessageAttemptRecoveredEventSchema = Schema.Struct({
  data: MessageAttemptRecoveredEventDataSchema,
  type: Schema.Literal('message.attempt.recovered').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.recovered')),
  ),
}).annotate({
  description:
    'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
})

export type MessageAttemptRecoveredEventSchema = Schema.Schema.Type<
  typeof MessageAttemptRecoveredEventSchema
>

export const HttpErrorOutSchema = Schema.Struct({ code: Schema.String, detail: Schema.String })

export type HttpErrorOutSchema = Schema.Schema.Type<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = Schema.Struct({
  loc: Schema.Array(Schema.String).annotate({
    description:
      'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
  }),
  msg: Schema.String.annotate({
    description: 'The message accompanying the validation error item.',
  }),
  type: Schema.String.annotate({
    description:
      'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
  }),
}).annotate({
  description:
    'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
})

export type ValidationErrorItemSchema = Schema.Schema.Type<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.Array(ValidationErrorItemSchema),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['My first application'] }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type ApplicationInSchema = Schema.Schema.Type<typeof ApplicationInSchema>

export const AppPortalAccessInSchema = Schema.Struct({
  featureFlags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'The set of feature flags the created token will have access to.',
        jsonSchemaExamples: [[]],
      }),
  ),
  application: Schema.optionalKey(
    Schema.NullOr(ApplicationInSchema).annotate({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    }),
  ),
})

export type AppPortalAccessInSchema = Schema.Schema.Type<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
  token: Schema.String.annotate({ jsonSchemaExamples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type AppPortalAccessOutSchema = Schema.Schema.Type<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = Schema.Struct({
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  metadata: Schema.Record(Schema.String, Schema.String),
})

export type ApplicationOutSchema = Schema.Schema.Type<typeof ApplicationOutSchema>

export const OrderingSchema = Schema.Literals(['ascending', 'descending']).annotate({
  description: 'Defines the ordering in a listing of results.',
})

export type OrderingSchema = Schema.Schema.Type<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = Schema.Struct({
  data: Schema.Array(ApplicationOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseApplicationOutSchema = Schema.Schema.Type<
  typeof ListResponseApplicationOutSchema
>

export const ApplicationPatchSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ApplicationPatchSchema = Schema.Schema.Type<typeof ApplicationPatchSchema>

export const EndpointInSchema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
    ).annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type EndpointInSchema = Schema.Schema.Type<typeof EndpointInSchema>

export const EndpointOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Schema.Record(Schema.String, Schema.String),
  description: Schema.String.annotate({ description: 'An example endpoint name' }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    }),
  ),
})

export type EndpointOutSchema = Schema.Schema.Type<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = Schema.Struct({
  data: Schema.Array(EndpointOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEndpointOutSchema = Schema.Schema.Type<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type EndpointUpdateSchema = Schema.Schema.Type<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  disabled: Schema.optionalKey(Schema.Boolean),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isUnique()),
    ),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isUnique()),
    ),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type EndpointPatchSchema = Schema.Schema.Type<typeof EndpointPatchSchema>

export const EndpointSecretOutSchema = Schema.Struct({
  key: Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)).annotate({
    description:
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
  }),
})

export type EndpointSecretOutSchema = Schema.Schema.Type<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = Schema.Struct({
  key: Schema.NullOr(Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  gracePeriodSeconds: Schema.NullOr(
    Schema.Number.check(
      Schema.isUint32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(86400)))
    .annotate({
      description:
        'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
    }),
})

export type EndpointSecretRotateInSchema = Schema.Schema.Type<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = Schema.Struct({
  since: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type EndpointStatsRangeSchema = Schema.Schema.Type<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = Schema.Struct({
  success: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  pending: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sending: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  fail: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  canceled: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type EndpointStatsSchema = Schema.Schema.Type<typeof EndpointStatsSchema>

export const EventExampleInSchema = Schema.Struct({
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
})

export type EventExampleInSchema = Schema.Schema.Type<typeof EventExampleInSchema>

export const MessageOutSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageOutSchema = Schema.Schema.Type<typeof MessageOutSchema>

export const RecoverInSchema = Schema.Struct({
  since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type RecoverInSchema = Schema.Schema.Type<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = Schema.Literal('running')

export type BackgroundTaskStatusSchema = Schema.Schema.Type<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = Schema.Literal('endpoint.recover')

export type BackgroundTaskTypeSchema = Schema.Schema.Type<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = Schema.Struct({
  id: Schema.String,
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type RecoverOutSchema = Schema.Schema.Type<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
  sensitive: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({ jsonSchemaExamples: [['Authorization']] }),
}).annotate({
  description:
    'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
})

export type EndpointHeadersOutSchema = Schema.Schema.Type<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersPatchInSchema = Schema.Schema.Type<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersInSchema = Schema.Schema.Type<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeInSchema = Schema.Schema.Type<typeof EventTypeInSchema>

export const EventTypeOutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean,
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeOutSchema = Schema.Schema.Type<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = Schema.Struct({
  data: Schema.Array(EventTypeOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEventTypeOutSchema = Schema.Schema.Type<
  typeof ListResponseEventTypeOutSchema
>

export const EventTypeUpdateSchema = Schema.Struct({
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeUpdateSchema = Schema.Schema.Type<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  archived: Schema.optionalKey(Schema.Boolean),
  deprecated: Schema.optionalKey(Schema.Boolean),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      jsonSchemaExamples: [
        {
          description: 'An invoice was paid by a user',
          properties: {
            invoiceId: { description: 'The invoice id', type: 'string' },
            userId: { description: 'The user id', type: 'string' },
          },
          required: ['invoiceId', 'userId'],
          title: 'Invoice Paid Event',
          type: 'object',
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypePatchSchema = Schema.Schema.Type<typeof EventTypePatchSchema>

export const MessageInSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  payloadRetentionPeriod: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(5n),
      Schema.isLessThanOrEqualToBigInt(90n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90n)))
    .annotate({ jsonSchemaExamples: [90] }),
  application: Schema.optionalKey(
    Schema.NullOr(ApplicationInSchema).annotate({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    }),
  ),
})

export type MessageInSchema = Schema.Schema.Type<typeof MessageInSchema>

export const ListResponseMessageOutSchema = Schema.Struct({
  data: Schema.Array(MessageOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageOutSchema = Schema.Schema.Type<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  )
    .check(Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Message ID or UID to delete' }),
})

export type BulkExpungeContentsInSchema = Schema.Schema.Type<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = Schema.Literals(['expunged', 'not-found'])

export type BulkExpungeStatusSchema = Schema.Schema.Type<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = Schema.Struct({
  results: Schema.Record(Schema.String, BulkExpungeStatusSchema).annotate({
    description: 'Results of expunging (by ID)',
  }),
})

export type BulkExpungeContentsOutSchema = Schema.Schema.Type<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
})

export type MessageStatusSchema = Schema.Schema.Type<typeof MessageStatusSchema>

export const MessageStatusTextSchema = Schema.Literals(['success', 'pending', 'fail', 'sending'])

export type MessageStatusTextSchema = Schema.Schema.Type<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = Schema.Literals([0, 1]).annotate({
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
})

export type MessageAttemptTriggerTypeSchema = Schema.Schema.Type<
  typeof MessageAttemptTriggerTypeSchema
>

export const MessageAttemptOutSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  response: Schema.String.annotate({ jsonSchemaExamples: ['{}'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  responseDurationMs: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Response duration in milliseconds.' }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttemptOutSchema = Schema.Schema.Type<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: Schema.String.annotate({ description: 'An example endpoint name' }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    }),
  ),
})

export type MessageEndpointOutSchema = Schema.Schema.Type<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = Schema.Struct({
  data: Schema.Array(MessageEndpointOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageEndpointOutSchema = Schema.Schema.Type<
  typeof ListResponseMessageEndpointOutSchema
>

export const EmptyResponseSchema = Schema.Struct({})

export type EmptyResponseSchema = Schema.Schema.Type<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = Schema.Struct({
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'A model containing information on a given message plus additional fields on the last attempt for that message.',
})

export type EndpointMessageOutSchema = Schema.Schema.Type<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = Schema.Struct({
  data: Schema.Array(EndpointMessageOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEndpointMessageOutSchema = Schema.Schema.Type<
  typeof ListResponseEndpointMessageOutSchema
>

export const StatusCodeClassSchema = Schema.Literals([0, 100, 200, 300, 400, 500]).annotate({
  description:
    'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
})

export type StatusCodeClassSchema = Schema.Schema.Type<typeof StatusCodeClassSchema>

export const ListResponseMessageAttemptOutSchema = Schema.Struct({
  data: Schema.Array(MessageAttemptOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageAttemptOutSchema = Schema.Schema.Type<
  typeof ListResponseMessageAttemptOutSchema
>
