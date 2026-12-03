import * as z from 'zod'

export const GoneExceptionSchema = z.any()

export type GoneExceptionSchema = z.infer<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenExceptionSchema = z.infer<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601Schema = z.infer<typeof TimestampIso8601Schema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const IdentitySchema = z.object({
  SourceIp: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The source IP address of the TCP connection making the request to API Gateway.',
      }),
  ),
  UserAgent: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The User Agent of the API caller.' }),
  ),
})

export type IdentitySchema = z.infer<typeof IdentitySchema>

export const GetConnectionResponseSchema = z.object({
  ConnectedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description: 'The time in ISO 8601 format for when the connection was established.',
        }),
    )
    .exactOptional(),
  Identity: z.intersection(IdentitySchema, z.any()).exactOptional(),
  LastActiveAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description: 'The time in ISO 8601 format for when the connection was last active.',
        }),
    )
    .exactOptional(),
})

export type GetConnectionResponseSchema = z.infer<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = z.any()

export type PayloadTooLargeExceptionSchema = z.infer<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = z
  .string()
  .max(131072)
  .meta({ description: 'The data to be sent to the client specified by its connection id.' })

export type DataSchema = z.infer<typeof DataSchema>

export const DeleteConnectionRequestSchema = z.object({})

export type DeleteConnectionRequestSchema = z.infer<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = z.object({})

export type GetConnectionRequestSchema = z.infer<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = z.object({
  Data: z.intersection(
    DataSchema,
    z
      .any()
      .meta({ description: 'The data to be sent to the client specified by its connection id.' }),
  ),
})

export type PostToConnectionRequestSchema = z.infer<typeof PostToConnectionRequestSchema>
