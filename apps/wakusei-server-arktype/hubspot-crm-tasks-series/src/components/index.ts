import { type } from 'arktype'

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object where each key is a context name and the value is an array of strings providing additional details.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition, with additional properties as arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, represented as a UUID. This should be included with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, where each item is an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more detailed information about the error, represented as a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type ErrorSchema = typeof ErrorSchema.infer

export const PublicTaskSeriesSchema = type({
  'repeatInterval?': type('string').describe(
    'The recurrence schedule as a standards-compliant RFC-5545 RRULE string.',
  ),
  'repeatStatus?': type('string').describe(
    'A string representing the current status of the task series repetition.',
  ),
  'startsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the task series is scheduled to start, in ISO 8601 format.'),
})

export type PublicTaskSeriesSchema = typeof PublicTaskSeriesSchema.infer

export const PublicTaskSeriesResponseSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the task series was created, in ISO 8601 format.'),
  id: type('string').describe(
    'The unique identifier for the task series, represented as a string.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, where each value is a string.',
  ),
  series: PublicTaskSeriesSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the task series was last updated, in ISO 8601 format.'),
})

export type PublicTaskSeriesResponseSchema = typeof PublicTaskSeriesResponseSchema.infer

export const StartTaskSeriesBodySchema = type({
  properties: type({ '[string]': 'string' }).describe(
    'A map of additional property names to their values, represented as a string-to-string object.',
  ),
  series: PublicTaskSeriesSchema,
  taskId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the task, represented as an integer in int64 format.'),
})

export type StartTaskSeriesBodySchema = typeof StartTaskSeriesBodySchema.infer

export const UpdateTaskSeriesBodySchema = type({
  'properties?': type({ '[string]': 'string' }).describe(
    'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
  ),
  'series?': PublicTaskSeriesSchema,
})

export type UpdateTaskSeriesBodySchema = typeof UpdateTaskSeriesBodySchema.infer
