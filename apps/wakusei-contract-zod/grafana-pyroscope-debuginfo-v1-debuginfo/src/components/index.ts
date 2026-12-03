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

export const DebuginfoV1FileMetadataDebuginfoTypeSchema = z.enum([
  'DEBUGINFO_TYPE_EXECUTABLE_FULL',
  'DEBUGINFO_TYPE_EXECUTABLE_NO_TEXT',
])

export type DebuginfoV1FileMetadataDebuginfoTypeSchema = z.infer<
  typeof DebuginfoV1FileMetadataDebuginfoTypeSchema
>

export const DebuginfoV1FileMetadataSchema = z.strictObject({
  GNU: z.string().exactOptional(),
  Golang: z.string().exactOptional(),
  OpenTelemetry: z
    .string()
    .meta({ description: 'optional libpf.FileID rom the otel profiler' })
    .exactOptional(),
  Name: z.string().exactOptional(),
  type: DebuginfoV1FileMetadataDebuginfoTypeSchema.exactOptional(),
})

export type DebuginfoV1FileMetadataSchema = z.infer<typeof DebuginfoV1FileMetadataSchema>

export const DebuginfoV1ShouldInitiateUploadRequestSchema = z.strictObject({
  file: DebuginfoV1FileMetadataSchema.meta({ description: 'bool force = ;' }).exactOptional(),
})

export type DebuginfoV1ShouldInitiateUploadRequestSchema = z.infer<
  typeof DebuginfoV1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1ShouldInitiateUploadResponseSchema = z.strictObject({
  shouldInitiateUpload: z.boolean().exactOptional(),
  reason: z.string().exactOptional(),
})

export type DebuginfoV1ShouldInitiateUploadResponseSchema = z.infer<
  typeof DebuginfoV1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1UploadChunkSchema = z.strictObject({ chunk: z.string().exactOptional() })

export type DebuginfoV1UploadChunkSchema = z.infer<typeof DebuginfoV1UploadChunkSchema>

export const DebuginfoV1UploadRequestSchema = z.xor([
  z.object({ chunk: DebuginfoV1UploadChunkSchema }),
  z.object({ init: DebuginfoV1ShouldInitiateUploadRequestSchema }),
])

export type DebuginfoV1UploadRequestSchema = z.infer<typeof DebuginfoV1UploadRequestSchema>

export const DebuginfoV1UploadResponseSchema = z.xor([
  z.object({ init: DebuginfoV1ShouldInitiateUploadResponseSchema }),
])

export type DebuginfoV1UploadResponseSchema = z.infer<typeof DebuginfoV1UploadResponseSchema>
