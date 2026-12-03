import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.literal(1),
  v.description('Define the version of the Connect protocol'),
)

export type ConnectProtocolVersionSchema = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.number(),
  v.description('Define the timeout, in ms'),
)

export type ConnectTimeoutHeaderSchema = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.pipe(
        v.string(),
        v.description(
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
        ),
      ),
      value: v.pipe(
        v.file(),
        v.description(
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
        ),
      ),
      debug: v.pipe(
        v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
        v.description(
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  ),
)

export type ConnectErrorDetailsAnySchema = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.partial(
    v.looseObject({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
        v.metadata({ examples: ['not_found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(ConnectErrorDetailsAnySchema),
        v.description(
          'A list of messages that carry the error details. There is no limit on the number of messages.',
        ),
      ),
    }),
  ),
  v.description(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  ),
)

export type ConnectErrorSchema = v.InferOutput<typeof ConnectErrorSchema>

export const DebuginfoV1FileMetadataDebuginfoTypeSchema = v.picklist([
  'DEBUGINFO_TYPE_EXECUTABLE_FULL',
  'DEBUGINFO_TYPE_EXECUTABLE_NO_TEXT',
])

export type DebuginfoV1FileMetadataDebuginfoTypeSchema = v.InferOutput<
  typeof DebuginfoV1FileMetadataDebuginfoTypeSchema
>

export const DebuginfoV1FileMetadataSchema = v.partial(
  v.strictObject({
    GNU: v.string(),
    Golang: v.string(),
    OpenTelemetry: v.pipe(v.string(), v.description('optional libpf.FileID rom the otel profiler')),
    Name: v.string(),
    type: DebuginfoV1FileMetadataDebuginfoTypeSchema,
  }),
)

export type DebuginfoV1FileMetadataSchema = v.InferOutput<typeof DebuginfoV1FileMetadataSchema>

export const DebuginfoV1ShouldInitiateUploadRequestSchema = v.partial(
  v.strictObject({ file: v.pipe(DebuginfoV1FileMetadataSchema, v.description('bool force = ;')) }),
)

export type DebuginfoV1ShouldInitiateUploadRequestSchema = v.InferOutput<
  typeof DebuginfoV1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1ShouldInitiateUploadResponseSchema = v.partial(
  v.strictObject({ shouldInitiateUpload: v.boolean(), reason: v.string() }),
)

export type DebuginfoV1ShouldInitiateUploadResponseSchema = v.InferOutput<
  typeof DebuginfoV1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1UploadChunkSchema = v.partial(v.strictObject({ chunk: v.string() }))

export type DebuginfoV1UploadChunkSchema = v.InferOutput<typeof DebuginfoV1UploadChunkSchema>

export const DebuginfoV1UploadRequestSchema = v.union([
  v.object({ chunk: DebuginfoV1UploadChunkSchema }),
  v.object({ init: DebuginfoV1ShouldInitiateUploadRequestSchema }),
])

export type DebuginfoV1UploadRequestSchema = v.InferOutput<typeof DebuginfoV1UploadRequestSchema>

export const DebuginfoV1UploadResponseSchema = v.union([
  v.object({ init: DebuginfoV1ShouldInitiateUploadResponseSchema }),
])

export type DebuginfoV1UploadResponseSchema = v.InferOutput<typeof DebuginfoV1UploadResponseSchema>
