import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersionSchema = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

export type ConnectTimeoutHeaderSchema = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })

export type ConnectErrorDetailsAnySchema = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
        'canceled',
        'unknown',
        'invalid_argument',
        'deadline_exceeded',
        'not_found',
        'already_exists',
        'permission_denied',
        'resource_exhausted',
        'failed_precondition',
        'aborted',
        'out_of_range',
        'unimplemented',
        'internal',
        'unavailable',
        'data_loss',
        'unauthenticated',
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })

export type ConnectErrorSchema = z.infer<typeof ConnectErrorSchema>

export const MetastoreV1DeleteTenantRequestSchema = z.strictObject({
  tenantId: z.string().exactOptional(),
})

export type MetastoreV1DeleteTenantRequestSchema = z.infer<
  typeof MetastoreV1DeleteTenantRequestSchema
>

export const MetastoreV1DeleteTenantResponseSchema = z.strictObject({})

export type MetastoreV1DeleteTenantResponseSchema = z.infer<
  typeof MetastoreV1DeleteTenantResponseSchema
>

export const MetastoreV1GetTenantRequestSchema = z.strictObject({
  tenantId: z.string().exactOptional(),
})

export type MetastoreV1GetTenantRequestSchema = z.infer<typeof MetastoreV1GetTenantRequestSchema>

export const MetastoreV1TenantStatsSchema = z.strictObject({
  dataIngested: z
    .boolean()
    .meta({ description: 'Whether we received any data at any time in the past.' })
    .exactOptional(),
  oldestProfileTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  newestProfileTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
})

export type MetastoreV1TenantStatsSchema = z.infer<typeof MetastoreV1TenantStatsSchema>

export const MetastoreV1GetTenantResponseSchema = z.strictObject({
  stats: MetastoreV1TenantStatsSchema.exactOptional(),
})

export type MetastoreV1GetTenantResponseSchema = z.infer<typeof MetastoreV1GetTenantResponseSchema>

export const MetastoreV1GetTenantsRequestSchema = z.strictObject({})

export type MetastoreV1GetTenantsRequestSchema = z.infer<typeof MetastoreV1GetTenantsRequestSchema>

export const MetastoreV1GetTenantsResponseSchema = z.strictObject({
  tenantIds: z.array(z.string()).exactOptional(),
})

export type MetastoreV1GetTenantsResponseSchema = z.infer<
  typeof MetastoreV1GetTenantsResponseSchema
>
