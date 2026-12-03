import { type } from 'arktype'

export const EndpointCreatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointCreatedEventDataSchema = typeof EndpointCreatedEventDataSchema.infer

export const EndpointCreatedEventSchema = type({
  data: EndpointCreatedEventDataSchema,
  type: "'endpoint.created'",
}).describe('Sent when an endpoint is created.')

export type EndpointCreatedEventSchema = typeof EndpointCreatedEventSchema.infer

export const EndpointDeletedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointDeletedEventDataSchema = typeof EndpointDeletedEventDataSchema.infer

export const EndpointDeletedEventSchema = type({
  data: EndpointDeletedEventDataSchema,
  type: "'endpoint.deleted'",
}).describe('Sent when an endpoint is deleted.')

export type EndpointDeletedEventSchema = typeof EndpointDeletedEventSchema.infer

export const EndpointDisabledEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  failSince: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEventDataSchema = typeof EndpointDisabledEventDataSchema.infer

export const EndpointDisabledEventSchema = type({
  data: EndpointDisabledEventDataSchema,
  type: "'endpoint.disabled'",
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEventSchema = typeof EndpointDisabledEventSchema.infer

export const EndpointUpdatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointUpdatedEventDataSchema = typeof EndpointUpdatedEventDataSchema.infer

export const EndpointUpdatedEventSchema = type({
  data: EndpointUpdatedEventDataSchema,
  type: "'endpoint.updated'",
}).describe('Sent when an endpoint is updated.')

export type EndpointUpdatedEventSchema = typeof EndpointUpdatedEventSchema.infer

export const MessageAttempetLastSchema = type({
  id: 'string',
  responseStatusCode: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttempetLastSchema = typeof MessageAttempetLastSchema.infer

export const MessageAttemptExhaustedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptExhaustedEventDataSchema =
  typeof MessageAttemptExhaustedEventDataSchema.infer

export const MessageAttemptExhaustedEventSchema = type({
  data: MessageAttemptExhaustedEventDataSchema,
  type: "'message.attempt.exhausted'",
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
)

export type MessageAttemptExhaustedEventSchema = typeof MessageAttemptExhaustedEventSchema.infer

export const MessageAttemptFailingEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptFailingEventDataSchema = typeof MessageAttemptFailingEventDataSchema.infer

export const MessageAttemptFailingEventSchema = type({
  data: MessageAttemptFailingEventDataSchema,
  type: "'message.attempt.failing'",
}).describe(
  "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
)

export type MessageAttemptFailingEventSchema = typeof MessageAttemptFailingEventSchema.infer

export const MessageAttemptRecoveredEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptRecoveredEventDataSchema =
  typeof MessageAttemptRecoveredEventDataSchema.infer

export const MessageAttemptRecoveredEventSchema = type({
  data: MessageAttemptRecoveredEventDataSchema,
  type: "'message.attempt.recovered'",
}).describe(
  'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
)

export type MessageAttemptRecoveredEventSchema = typeof MessageAttemptRecoveredEventSchema.infer

export const HttpErrorOutSchema = type({ code: 'string', detail: 'string' })

export type HttpErrorOutSchema = typeof HttpErrorOutSchema.infer

export const ValidationErrorItemSchema = type({
  loc: type('string[]').describe(
    'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
  ),
  msg: type('string').describe('The message accompanying the validation error item.'),
  type: type('string').describe(
    'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
  ),
}).describe(
  'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
)

export type ValidationErrorItemSchema = typeof ValidationErrorItemSchema.infer

export const HTTPValidationErrorSchema = type({ detail: type(ValidationErrorItemSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const ApplicationInSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throttleRate?': type('number.integer >= 1 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  'metadata?': type({ '[string]': 'string' }),
})

export type ApplicationInSchema = typeof ApplicationInSchema.infer

export const AppPortalAccessInSchema = type({
  'featureFlags?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The set of feature flags the created token will have access to.'),
  'application?': type(ApplicationInSchema)
    .or('null')
    .describe(
      'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    ),
})

export type AppPortalAccessInSchema = typeof AppPortalAccessInSchema.infer

export const AppPortalAccessOutSchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  token: 'string',
})

export type AppPortalAccessOutSchema = typeof AppPortalAccessOutSchema.infer

export const ApplicationOutSchema = type({
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  name: 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  metadata: type({ '[string]': 'string' }),
})

export type ApplicationOutSchema = typeof ApplicationOutSchema.infer

export const OrderingSchema = type("'ascending' | 'descending'").describe(
  'Defines the ordering in a listing of results.',
)

export type OrderingSchema = typeof OrderingSchema.infer

export const ListResponseApplicationOutSchema = type({
  data: type(ApplicationOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseApplicationOutSchema = typeof ListResponseApplicationOutSchema.infer

export const ApplicationPatchSchema = type({
  'name?': 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'metadata?': type({ '[string]': 'string' }),
})

export type ApplicationPatchSchema = typeof ApplicationPatchSchema.infer

export const EndpointInSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 1 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  'secret?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointInSchema = typeof EndpointInSchema.infer

export const EndpointOutSchema = type({
  id: 'string',
  metadata: type({ '[string]': 'string' }),
  description: type('string').describe('An example endpoint name'),
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiry?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    ),
})

export type EndpointOutSchema = typeof EndpointOutSchema.infer

export const ListResponseEndpointOutSchema = type({
  data: type(EndpointOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEndpointOutSchema = typeof ListResponseEndpointOutSchema.infer

export const EndpointUpdateSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 1 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointUpdateSchema = typeof EndpointUpdateSchema.infer

export const EndpointPatchSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'url?': 'string.url',
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointPatchSchema = typeof EndpointPatchSchema.infer

export const EndpointSecretOutSchema = type({
  key: type('string')
    .and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
})

export type EndpointSecretOutSchema = typeof EndpointSecretOutSchema.infer

export const EndpointSecretRotateInSchema = type({
  'key?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
  'gracePeriodSeconds?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 & number.integer <= 604800 | null',
  ).describe(
    'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
  ),
})

export type EndpointSecretRotateInSchema = typeof EndpointSecretRotateInSchema.infer

export const EndpointStatsRangeSchema = type({
  'since?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type EndpointStatsRangeSchema = typeof EndpointStatsRangeSchema.infer

export const EndpointStatsSchema = type({
  success: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  pending: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sending: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  fail: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  canceled: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type EndpointStatsSchema = typeof EndpointStatsSchema.infer

export const EventExampleInSchema = type({
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type EventExampleInSchema = typeof EventExampleInSchema.infer

export const MessageOutSchema = type({
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageOutSchema = typeof MessageOutSchema.infer

export const RecoverInSchema = type({
  since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type RecoverInSchema = typeof RecoverInSchema.infer

export const BackgroundTaskStatusSchema = type("'running'")

export type BackgroundTaskStatusSchema = typeof BackgroundTaskStatusSchema.infer

export const BackgroundTaskTypeSchema = type("'endpoint.recover'")

export type BackgroundTaskTypeSchema = typeof BackgroundTaskTypeSchema.infer

export const RecoverOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type RecoverOutSchema = typeof RecoverOutSchema.infer

export const EndpointHeadersOutSchema = type({
  headers: type({ '[string]': 'string' }),
  sensitive: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
)

export type EndpointHeadersOutSchema = typeof EndpointHeadersOutSchema.infer

export const EndpointHeadersPatchInSchema = type({ headers: type({ '[string]': 'string | null' }) })

export type EndpointHeadersPatchInSchema = typeof EndpointHeadersPatchInSchema.infer

export const EndpointHeadersInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersInSchema = typeof EndpointHeadersInSchema.infer

export const EventTypeInSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  description: 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeInSchema = typeof EventTypeInSchema.infer

export const EventTypeOutSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  description: 'string',
  'archived?': 'boolean',
  deprecated: 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeOutSchema = typeof EventTypeOutSchema.infer

export const ListResponseEventTypeOutSchema = type({
  data: type(EventTypeOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEventTypeOutSchema = typeof ListResponseEventTypeOutSchema.infer

export const EventTypeUpdateSchema = type({
  description: 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeUpdateSchema = typeof EventTypeUpdateSchema.infer

export const EventTypePatchSchema = type({
  'description?': 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' })).or('null'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypePatchSchema = typeof EventTypePatchSchema.infer

export const MessageInSchema = type({
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  'payloadRetentionPeriod?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 5n || ctx.mustBe('at least 5'))
    .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
  'application?': type(ApplicationInSchema)
    .or('null')
    .describe(
      'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    ),
})

export type MessageInSchema = typeof MessageInSchema.infer

export const ListResponseMessageOutSchema = type({
  data: type(MessageOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageOutSchema = typeof ListResponseMessageOutSchema.infer

export const BulkExpungeContentsInSchema = type({
  'ids?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Message ID or UID to delete'),
})

export type BulkExpungeContentsInSchema = typeof BulkExpungeContentsInSchema.infer

export const BulkExpungeStatusSchema = type("'expunged' | 'not-found'")

export type BulkExpungeStatusSchema = typeof BulkExpungeStatusSchema.infer

export const BulkExpungeContentsOutSchema = type({
  results: type({ '[string]': BulkExpungeStatusSchema }).describe('Results of expunging (by ID)'),
})

export type BulkExpungeContentsOutSchema = typeof BulkExpungeContentsOutSchema.infer

export const MessageStatusSchema = type('0 | 1 | 2 | 3').describe(
  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
)

export type MessageStatusSchema = typeof MessageStatusSchema.infer

export const MessageStatusTextSchema = type("'success' | 'pending' | 'fail' | 'sending'")

export type MessageStatusTextSchema = typeof MessageStatusTextSchema.infer

export const MessageAttemptTriggerTypeSchema = type('0 | 1').describe(
  'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
)

export type MessageAttemptTriggerTypeSchema = typeof MessageAttemptTriggerTypeSchema.infer

export const MessageAttemptOutSchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  response: 'string',
  responseStatusCode: 'number.integer',
  responseDurationMs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Response duration in milliseconds.'),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: 'string',
  endpointId: 'string',
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttemptOutSchema = typeof MessageAttemptOutSchema.infer

export const MessageEndpointOutSchema = type({
  id: 'string',
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  description: type('string').describe('An example endpoint name'),
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiry?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    ),
})

export type MessageEndpointOutSchema = typeof MessageEndpointOutSchema.infer

export const ListResponseMessageEndpointOutSchema = type({
  data: type(MessageEndpointOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageEndpointOutSchema = typeof ListResponseMessageEndpointOutSchema.infer

export const EmptyResponseSchema = type({})

export type EmptyResponseSchema = typeof EmptyResponseSchema.infer

export const EndpointMessageOutSchema = type({
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'A model containing information on a given message plus additional fields on the last attempt for that message.',
)

export type EndpointMessageOutSchema = typeof EndpointMessageOutSchema.infer

export const ListResponseEndpointMessageOutSchema = type({
  data: type(EndpointMessageOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEndpointMessageOutSchema = typeof ListResponseEndpointMessageOutSchema.infer

export const StatusCodeClassSchema = type('0 | 100 | 200 | 300 | 400 | 500').describe(
  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
)

export type StatusCodeClassSchema = typeof StatusCodeClassSchema.infer

export const ListResponseMessageAttemptOutSchema = type({
  data: type(MessageAttemptOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageAttemptOutSchema = typeof ListResponseMessageAttemptOutSchema.infer
