import * as z from 'zod'

export const JsonDocumentSchema = z.string()

export type JsonDocumentSchema = z.infer<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The output from the DeleteThingShadow operation.' })

export type DeleteThingShadowResponseSchema = z.infer<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedExceptionSchema = z.infer<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureExceptionSchema = z.infer<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = z.any()

export type MethodNotAllowedExceptionSchema = z.infer<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = z.any()

export type UnsupportedDocumentEncodingExceptionSchema = z.infer<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = z.string()

export type TopicSchema = z.infer<typeof TopicSchema>

export const PayloadSchema = z.string()

export type PayloadSchema = z.infer<typeof PayloadSchema>

export const QosSchema = z.int().min(0).max(1)

export type QosSchema = z.infer<typeof QosSchema>

export const TimestampSchema = z.int()

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const UserPropertiesBlobSchema = z.string()

export type UserPropertiesBlobSchema = z.infer<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = z
  .object({
    topic: z
      .intersection(
        TopicSchema,
        z
          .any()
          .meta({ description: 'The topic name to which the retained message was published.' }),
      )
      .exactOptional(),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description: 'The Base64-encoded message payload of the retained message body.',
          }),
      )
      .exactOptional(),
    qos: z
      .intersection(
        QosSchema,
        z
          .any()
          .meta({
            description: 'The quality of service (QoS) level used to publish the retained message.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          }),
      )
      .exactOptional(),
    userProperties: z
      .intersection(
        UserPropertiesBlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetRetainedMessage operation.' })

export type GetRetainedMessageResponseSchema = z.infer<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = z
  .object({
    payload: z
      .intersection(
        JsonDocumentSchema,
        z.any().meta({ description: 'The state information, in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetThingShadow operation.' })

export type GetThingShadowResponseSchema = z.infer<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(64)

export type ShadowNameSchema = z.infer<typeof ShadowNameSchema>

export const NamedShadowListSchema = z.array(ShadowNameSchema)

export type NamedShadowListSchema = z.infer<typeof NamedShadowListSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = z.object({
  results: z
    .intersection(
      NamedShadowListSchema,
      z.any().meta({ description: 'The list of shadows for the specified thing.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  timestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Epoch date and time the response was generated by IoT.' }),
    )
    .exactOptional(),
})

export type ListNamedShadowsForThingResponseSchema = z.infer<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = z.int()

export type PayloadSizeSchema = z.infer<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = z
  .object({
    topic: z
      .intersection(
        TopicSchema,
        z
          .any()
          .meta({ description: 'The topic name to which the retained message was published.' }),
      )
      .exactOptional(),
    payloadSize: z
      .intersection(
        PayloadSizeSchema,
        z.any().meta({ description: "The size of the retained message's payload in bytes." }),
      )
      .exactOptional(),
    qos: z
      .intersection(
        QosSchema,
        z
          .any()
          .meta({
            description: 'The quality of service (QoS) level used to publish the retained message.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a single retained message.' })

export type RetainedMessageSummarySchema = z.infer<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = z.array(RetainedMessageSummarySchema)

export type RetainedMessageListSchema = z.infer<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = z.object({
  retainedTopics: z
    .intersection(
      RetainedMessageListSchema,
      z
        .any()
        .meta({
          description:
            "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListRetainedMessagesResponseSchema = z.infer<typeof ListRetainedMessagesResponseSchema>

export const UpdateThingShadowResponseSchema = z
  .object({
    payload: z
      .intersection(
        JsonDocumentSchema,
        z.any().meta({ description: 'The state information, in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the UpdateThingShadow operation.' })

export type UpdateThingShadowResponseSchema = z.infer<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = z.any()

export type RequestEntityTooLargeExceptionSchema = z.infer<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = z.string()

export type ContentTypeSchema = z.infer<typeof ContentTypeSchema>

export const CorrelationDataSchema = z.string()

export type CorrelationDataSchema = z.infer<typeof CorrelationDataSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingNameSchema = z.infer<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThingShadow operation.' })

export type DeleteThingShadowRequestSchema = z.infer<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetRetainedMessage operation.' })

export type GetRetainedMessageRequestSchema = z.infer<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetThingShadow operation.' })

export type GetThingShadowRequestSchema = z.infer<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = z.int().min(1).max(100)

export type PageSizeSchema = z.infer<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = z.object({})

export type ListNamedShadowsForThingRequestSchema = z.infer<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = z.int().min(1).max(200)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = z.object({})

export type ListRetainedMessagesRequestSchema = z.infer<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = z.int()

export type MessageExpirySchema = z.infer<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = z.enum(['UNSPECIFIED_BYTES', 'UTF8_DATA'])

export type PayloadFormatIndicatorSchema = z.infer<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = z.boolean()

export type RetainSchema = z.infer<typeof RetainSchema>

export const UserPropertiesSchema = z.string()

export type UserPropertiesSchema = z.infer<typeof UserPropertiesSchema>

export const ResponseTopicSchema = z.string()

export type ResponseTopicSchema = z.infer<typeof ResponseTopicSchema>

export const PublishRequestSchema = z
  .object({
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the Publish operation.' })

export type PublishRequestSchema = z.infer<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The input for the UpdateThingShadow operation.' })

export type UpdateThingShadowRequestSchema = z.infer<typeof UpdateThingShadowRequestSchema>
