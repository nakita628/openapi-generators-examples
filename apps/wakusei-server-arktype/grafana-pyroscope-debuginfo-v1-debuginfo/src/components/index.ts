import { type } from 'arktype'

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersionSchema = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

export type ConnectTimeoutHeaderSchema = typeof ConnectTimeoutHeaderSchema.infer

export const ConnectErrorDetailsAnySchema = type({
  'type?': type('string').describe(
    'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
  ),
  'value?': type('File').describe(
    'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
  ),
  'debug?': type('unknown')
    .describe('Detailed error information.')
    .describe(
      "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    ),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

export type ConnectErrorDetailsAnySchema = typeof ConnectErrorDetailsAnySchema.infer

export const ConnectErrorSchema = type({
  'code?': type(
    "'canceled' | 'unknown' | 'invalid_argument' | 'deadline_exceeded' | 'not_found' | 'already_exists' | 'permission_denied' | 'resource_exhausted' | 'failed_precondition' | 'aborted' | 'out_of_range' | 'unimplemented' | 'internal' | 'unavailable' | 'data_loss' | 'unauthenticated'",
  ).describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(ConnectErrorDetailsAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details. There is no limit on the number of messages.',
    ),
  '+': 'delete',
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectErrorSchema = typeof ConnectErrorSchema.infer

export const DebuginfoV1FileMetadataDebuginfoTypeSchema = type(
  "'DEBUGINFO_TYPE_EXECUTABLE_FULL' | 'DEBUGINFO_TYPE_EXECUTABLE_NO_TEXT'",
)

export type DebuginfoV1FileMetadataDebuginfoTypeSchema =
  typeof DebuginfoV1FileMetadataDebuginfoTypeSchema.infer

export const DebuginfoV1FileMetadataSchema = type({
  'GNU?': 'string',
  'Golang?': 'string',
  'OpenTelemetry?': type('string').describe('optional libpf.FileID rom the otel profiler'),
  'Name?': 'string',
  'type?': DebuginfoV1FileMetadataDebuginfoTypeSchema,
  '+': 'reject',
})

export type DebuginfoV1FileMetadataSchema = typeof DebuginfoV1FileMetadataSchema.infer

export const DebuginfoV1ShouldInitiateUploadRequestSchema = type({
  'file?': DebuginfoV1FileMetadataSchema.describe('bool force = ;'),
  '+': 'reject',
})

export type DebuginfoV1ShouldInitiateUploadRequestSchema =
  typeof DebuginfoV1ShouldInitiateUploadRequestSchema.infer

export const DebuginfoV1ShouldInitiateUploadResponseSchema = type({
  'shouldInitiateUpload?': 'boolean',
  'reason?': 'string',
  '+': 'reject',
})

export type DebuginfoV1ShouldInitiateUploadResponseSchema =
  typeof DebuginfoV1ShouldInitiateUploadResponseSchema.infer

export const DebuginfoV1UploadChunkSchema = type({ 'chunk?': 'string', '+': 'reject' })

export type DebuginfoV1UploadChunkSchema = typeof DebuginfoV1UploadChunkSchema.infer

export const DebuginfoV1UploadRequestSchema = type(
  type({ chunk: DebuginfoV1UploadChunkSchema }),
).or(type({ init: DebuginfoV1ShouldInitiateUploadRequestSchema }))

export type DebuginfoV1UploadRequestSchema = typeof DebuginfoV1UploadRequestSchema.infer

export const DebuginfoV1UploadResponseSchema = type({
  init: DebuginfoV1ShouldInitiateUploadResponseSchema,
})

export type DebuginfoV1UploadResponseSchema = typeof DebuginfoV1UploadResponseSchema.infer
