import * as v from 'valibot'

export const GoneExceptionSchema = v.any()

export type GoneExceptionSchema = v.InferOutput<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601Schema = v.InferOutput<typeof TimestampIso8601Schema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const IdentitySchema = v.object({
  SourceIp: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The source IP address of the TCP connection making the request to API Gateway.',
      ),
    ),
  ]),
  UserAgent: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The User Agent of the API caller.')),
  ]),
})

export type IdentitySchema = v.InferOutput<typeof IdentitySchema>

export const GetConnectionResponseSchema = v.partial(
  v.object({
    ConnectedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description('The time in ISO 8601 format for when the connection was established.'),
      ),
    ]),
    Identity: v.intersect([IdentitySchema, v.any()]),
    LastActiveAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description('The time in ISO 8601 format for when the connection was last active.'),
      ),
    ]),
  }),
)

export type GetConnectionResponseSchema = v.InferOutput<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = v.any()

export type PayloadTooLargeExceptionSchema = v.InferOutput<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131072)),
  v.description('The data to be sent to the client specified by its connection id.'),
)

export type DataSchema = v.InferOutput<typeof DataSchema>

export const DeleteConnectionRequestSchema = v.partial(v.object({}))

export type DeleteConnectionRequestSchema = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = v.partial(v.object({}))

export type GetConnectionRequestSchema = v.InferOutput<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = v.object({
  Data: v.intersect([
    DataSchema,
    v.pipe(
      v.any(),
      v.description('The data to be sent to the client specified by its connection id.'),
    ),
  ]),
})

export type PostToConnectionRequestSchema = v.InferOutput<typeof PostToConnectionRequestSchema>
