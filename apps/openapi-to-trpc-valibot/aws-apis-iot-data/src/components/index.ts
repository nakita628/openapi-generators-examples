import * as v from 'valibot'

export const JsonDocumentSchema = v.string()

export type JsonDocumentSchema = v.InferOutput<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = v.pipe(
  v.object({
    payload: v.intersect([
      JsonDocumentSchema,
      v.pipe(v.any(), v.description('The state information, in JSON format.')),
    ]),
  }),
  v.description('The output from the DeleteThingShadow operation.'),
)

export type DeleteThingShadowResponseSchema = v.InferOutput<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureExceptionSchema = v.InferOutput<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = v.any()

export type MethodNotAllowedExceptionSchema = v.InferOutput<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = v.any()

export type UnsupportedDocumentEncodingExceptionSchema = v.InferOutput<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = v.string()

export type TopicSchema = v.InferOutput<typeof TopicSchema>

export const PayloadSchema = v.string()

export type PayloadSchema = v.InferOutput<typeof PayloadSchema>

export const QosSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))

export type QosSchema = v.InferOutput<typeof QosSchema>

export const TimestampSchema = v.pipe(v.number(), v.integer())

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const UserPropertiesBlobSchema = v.string()

export type UserPropertiesBlobSchema = v.InferOutput<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.intersect([
        TopicSchema,
        v.pipe(
          v.any(),
          v.description('The topic name to which the retained message was published.'),
        ),
      ]),
      payload: v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description('The Base64-encoded message payload of the retained message body.'),
        ),
      ]),
      qos: v.intersect([
        QosSchema,
        v.pipe(
          v.any(),
          v.description('The quality of service (QoS) level used to publish the retained message.'),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          ),
        ),
      ]),
      userProperties: v.intersect([
        UserPropertiesBlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the GetRetainedMessage operation.'),
)

export type GetRetainedMessageResponseSchema = v.InferOutput<
  typeof GetRetainedMessageResponseSchema
>

export const GetThingShadowResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
  ),
  v.description('The output from the GetThingShadow operation.'),
)

export type GetThingShadowResponseSchema = v.InferOutput<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ShadowNameSchema = v.InferOutput<typeof ShadowNameSchema>

export const NamedShadowListSchema = v.array(ShadowNameSchema)

export type NamedShadowListSchema = v.InferOutput<typeof NamedShadowListSchema>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = v.partial(
  v.object({
    results: v.intersect([
      NamedShadowListSchema,
      v.pipe(v.any(), v.description('The list of shadows for the specified thing.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
    timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The Epoch date and time the response was generated by IoT.')),
    ]),
  }),
)

export type ListNamedShadowsForThingResponseSchema = v.InferOutput<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = v.pipe(v.number(), v.integer())

export type PayloadSizeSchema = v.InferOutput<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = v.pipe(
  v.partial(
    v.object({
      topic: v.intersect([
        TopicSchema,
        v.pipe(
          v.any(),
          v.description('The topic name to which the retained message was published.'),
        ),
      ]),
      payloadSize: v.intersect([
        PayloadSizeSchema,
        v.pipe(v.any(), v.description("The size of the retained message's payload in bytes.")),
      ]),
      qos: v.intersect([
        QosSchema,
        v.pipe(
          v.any(),
          v.description('The quality of service (QoS) level used to publish the retained message.'),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a single retained message.'),
)

export type RetainedMessageSummarySchema = v.InferOutput<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = v.array(RetainedMessageSummarySchema)

export type RetainedMessageListSchema = v.InferOutput<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = v.partial(
  v.object({
    retainedTopics: v.intersect([
      RetainedMessageListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListRetainedMessagesResponseSchema = v.InferOutput<
  typeof ListRetainedMessagesResponseSchema
>

export const UpdateThingShadowResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
  ),
  v.description('The output from the UpdateThingShadow operation.'),
)

export type UpdateThingShadowResponseSchema = v.InferOutput<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = v.any()

export type RequestEntityTooLargeExceptionSchema = v.InferOutput<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = v.string()

export type ContentTypeSchema = v.InferOutput<typeof ContentTypeSchema>

export const CorrelationDataSchema = v.string()

export type CorrelationDataSchema = v.InferOutput<typeof CorrelationDataSchema>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingNameSchema = v.InferOutput<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteThingShadow operation.'),
)

export type DeleteThingShadowRequestSchema = v.InferOutput<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetRetainedMessage operation.'),
)

export type GetRetainedMessageRequestSchema = v.InferOutput<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetThingShadow operation.'),
)

export type GetThingShadowRequestSchema = v.InferOutput<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PageSizeSchema = v.InferOutput<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = v.partial(v.object({}))

export type ListNamedShadowsForThingRequestSchema = v.InferOutput<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = v.partial(v.object({}))

export type ListRetainedMessagesRequestSchema = v.InferOutput<
  typeof ListRetainedMessagesRequestSchema
>

export const MessageExpirySchema = v.pipe(v.number(), v.integer())

export type MessageExpirySchema = v.InferOutput<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = v.picklist(['UNSPECIFIED_BYTES', 'UTF8_DATA'])

export type PayloadFormatIndicatorSchema = v.InferOutput<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = v.boolean()

export type RetainSchema = v.InferOutput<typeof RetainSchema>

export const UserPropertiesSchema = v.string()

export type UserPropertiesSchema = v.InferOutput<typeof UserPropertiesSchema>

export const ResponseTopicSchema = v.string()

export type ResponseTopicSchema = v.InferOutput<typeof ResponseTopicSchema>

export const PublishRequestSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.intersect([
        PayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the Publish operation.'),
)

export type PublishRequestSchema = v.InferOutput<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = v.pipe(
  v.object({
    payload: v.intersect([
      JsonDocumentSchema,
      v.pipe(v.any(), v.description('The state information, in JSON format.')),
    ]),
  }),
  v.description('The input for the UpdateThingShadow operation.'),
)

export type UpdateThingShadowRequestSchema = v.InferOutput<typeof UpdateThingShadowRequestSchema>
