import { type } from 'arktype'

export const GoneExceptionSchema = type('unknown')

export type GoneExceptionSchema = typeof GoneExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601Schema = typeof TimestampIso8601Schema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const IdentitySchema = type({
  SourceIp: type(StringSchema).and(
    type('unknown').describe(
      'The source IP address of the TCP connection making the request to API Gateway.',
    ),
  ),
  UserAgent: type(StringSchema).and(type('unknown').describe('The User Agent of the API caller.')),
})

export type IdentitySchema = typeof IdentitySchema.infer

export const GetConnectionResponseSchema = type({
  'ConnectedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The time in ISO 8601 format for when the connection was established.',
    ),
  ),
  'Identity?': type(IdentitySchema).and('unknown'),
  'LastActiveAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The time in ISO 8601 format for when the connection was last active.',
    ),
  ),
})

export type GetConnectionResponseSchema = typeof GetConnectionResponseSchema.infer

export const PayloadTooLargeExceptionSchema = type('unknown')

export type PayloadTooLargeExceptionSchema = typeof PayloadTooLargeExceptionSchema.infer

export const DataSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))
  .describe('The data to be sent to the client specified by its connection id.')

export type DataSchema = typeof DataSchema.infer

export const DeleteConnectionRequestSchema = type({})

export type DeleteConnectionRequestSchema = typeof DeleteConnectionRequestSchema.infer

export const GetConnectionRequestSchema = type({})

export type GetConnectionRequestSchema = typeof GetConnectionRequestSchema.infer

export const PostToConnectionRequestSchema = type({
  Data: type(DataSchema).and(
    type('unknown').describe('The data to be sent to the client specified by its connection id.'),
  ),
})

export type PostToConnectionRequestSchema = typeof PostToConnectionRequestSchema.infer
