import * as v from 'valibot'

export const EventSourceNameSchema = v.pipe(
  v.string(),
  v.regex(/aws\.partner(\/[\.\-_A-Za-z0-9]+){2,}/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EventSourceNameSchema = v.InferOutput<typeof EventSourceNameSchema>

export const ActivateEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(v.any(), v.description('The name of the partner event source to activate.')),
  ]),
})

export type ActivateEventSourceRequestSchema = v.InferOutput<
  typeof ActivateEventSourceRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationExceptionSchema = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const InvalidStateExceptionSchema = v.any()

export type InvalidStateExceptionSchema = v.InferOutput<typeof InvalidStateExceptionSchema>

export const InternalExceptionSchema = v.any()

export type InternalExceptionSchema = v.InferOutput<typeof InternalExceptionSchema>

export const OperationDisabledExceptionSchema = v.any()

export type OperationDisabledExceptionSchema = v.InferOutput<
  typeof OperationDisabledExceptionSchema
>

export const ReplayArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/[\.\-_A-Za-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ReplayArnSchema = v.InferOutput<typeof ReplayArnSchema>

export const ReplayStateSchema = v.picklist([
  'STARTING',
  'RUNNING',
  'CANCELLING',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
])

export type ReplayStateSchema = v.InferOutput<typeof ReplayStateSchema>

export const ReplayStateReasonSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ReplayStateReasonSchema = v.InferOutput<typeof ReplayStateReasonSchema>

export const CancelReplayResponseSchema = v.partial(
  v.object({
    ReplayArn: v.intersect([
      ReplayArnSchema,
      v.pipe(v.any(), v.description('The ARN of the replay to cancel.')),
    ]),
    State: v.intersect([
      ReplayStateSchema,
      v.pipe(v.any(), v.description('The current state of the replay.')),
    ]),
    StateReason: v.intersect([
      ReplayStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the replay is in the current state.')),
    ]),
  }),
)

export type CancelReplayResponseSchema = v.InferOutput<typeof CancelReplayResponseSchema>

export const ReplayNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ReplayNameSchema = v.InferOutput<typeof ReplayNameSchema>

export const CancelReplayRequestSchema = v.object({
  ReplayName: v.intersect([
    ReplayNameSchema,
    v.pipe(v.any(), v.description('The name of the replay to cancel.')),
  ]),
})

export type CancelReplayRequestSchema = v.InferOutput<typeof CancelReplayRequestSchema>

export const IllegalStatusExceptionSchema = v.any()

export type IllegalStatusExceptionSchema = v.InferOutput<typeof IllegalStatusExceptionSchema>

export const ApiDestinationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:api-destination\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ApiDestinationArnSchema = v.InferOutput<typeof ApiDestinationArnSchema>

export const ApiDestinationStateSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type ApiDestinationStateSchema = v.InferOutput<typeof ApiDestinationStateSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const CreateApiDestinationResponseSchema = v.partial(
  v.object({
    ApiDestinationArn: v.intersect([
      ApiDestinationArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the API destination that was created by the request.'),
      ),
    ]),
    ApiDestinationState: v.intersect([
      ApiDestinationStateSchema,
      v.pipe(
        v.any(),
        v.description('The state of the API destination that was created by the request.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp indicating the time that the API destination was created.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A time stamp indicating the time that the API destination was last modified.',
        ),
      ),
    ]),
  }),
)

export type CreateApiDestinationResponseSchema = v.InferOutput<
  typeof CreateApiDestinationResponseSchema
>

export const ApiDestinationNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ApiDestinationNameSchema = v.InferOutput<typeof ApiDestinationNameSchema>

export const ApiDestinationDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.maxCodePoints(512),
)

export type ApiDestinationDescriptionSchema = v.InferOutput<typeof ApiDestinationDescriptionSchema>

export const ConnectionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:connection\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ConnectionArnSchema = v.InferOutput<typeof ConnectionArnSchema>

export const HttpsEndpointSchema = v.pipe(
  v.string(),
  v.regex(/^((%[0-9A-Fa-f]{2}|[-()_.!~*';\/?:@\x26=+$,A-Za-z0-9])+)([).!';\/?:,])?$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type HttpsEndpointSchema = v.InferOutput<typeof HttpsEndpointSchema>

export const ApiDestinationHttpMethodSchema = v.picklist([
  'POST',
  'GET',
  'HEAD',
  'OPTIONS',
  'PUT',
  'PATCH',
  'DELETE',
])

export type ApiDestinationHttpMethodSchema = v.InferOutput<typeof ApiDestinationHttpMethodSchema>

export const ApiDestinationInvocationRateLimitPerSecondSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type ApiDestinationInvocationRateLimitPerSecondSchema = v.InferOutput<
  typeof ApiDestinationInvocationRateLimitPerSecondSchema
>

export const CreateApiDestinationRequestSchema = v.object({
  Name: v.intersect([
    ApiDestinationNameSchema,
    v.pipe(v.any(), v.description('The name for the API destination to create.')),
  ]),
  Description: v.optional(
    v.intersect([
      ApiDestinationDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the API destination to create.')),
    ]),
  ),
  ConnectionArn: v.intersect([
    ConnectionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the connection to use for the API destination. The destination endpoint must support the authorization type specified for the connection.',
      ),
    ),
  ]),
  InvocationEndpoint: v.intersect([
    HttpsEndpointSchema,
    v.pipe(
      v.any(),
      v.description('The URL to the HTTP invocation endpoint for the API destination.'),
    ),
  ]),
  HttpMethod: v.intersect([
    ApiDestinationHttpMethodSchema,
    v.pipe(
      v.any(),
      v.description('The method to use for the request to the HTTP invocation endpoint.'),
    ),
  ]),
  InvocationRateLimitPerSecond: v.optional(
    v.intersect([
      ApiDestinationInvocationRateLimitPerSecondSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of requests per second to send to the HTTP invocation endpoint.',
        ),
      ),
    ]),
  ),
})

export type CreateApiDestinationRequestSchema = v.InferOutput<
  typeof CreateApiDestinationRequestSchema
>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ArchiveArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ArchiveArnSchema = v.InferOutput<typeof ArchiveArnSchema>

export const ArchiveStateSchema = v.picklist([
  'ENABLED',
  'DISABLED',
  'CREATING',
  'UPDATING',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type ArchiveStateSchema = v.InferOutput<typeof ArchiveStateSchema>

export const ArchiveStateReasonSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ArchiveStateReasonSchema = v.InferOutput<typeof ArchiveStateReasonSchema>

export const CreateArchiveResponseSchema = v.partial(
  v.object({
    ArchiveArn: v.intersect([
      ArchiveArnSchema,
      v.pipe(v.any(), v.description('The ARN of the archive that was created.')),
    ]),
    State: v.intersect([
      ArchiveStateSchema,
      v.pipe(v.any(), v.description('The state of the archive that was created.')),
    ]),
    StateReason: v.intersect([
      ArchiveStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the archive is in the state.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the archive was created.')),
    ]),
  }),
)

export type CreateArchiveResponseSchema = v.InferOutput<typeof CreateArchiveResponseSchema>

export const ArchiveNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(48),
)

export type ArchiveNameSchema = v.InferOutput<typeof ArchiveNameSchema>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const ArchiveDescriptionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ArchiveDescriptionSchema = v.InferOutput<typeof ArchiveDescriptionSchema>

export const EventPatternSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type EventPatternSchema = v.InferOutput<typeof EventPatternSchema>

export const RetentionDaysSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type RetentionDaysSchema = v.InferOutput<typeof RetentionDaysSchema>

export const CreateArchiveRequestSchema = v.object({
  ArchiveName: v.intersect([
    ArchiveNameSchema,
    v.pipe(v.any(), v.description('The name for the archive to create.')),
  ]),
  EventSourceArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the event bus that sends events to the archive.')),
  ]),
  Description: v.optional(
    v.intersect([
      ArchiveDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the archive.')),
    ]),
  ),
  EventPattern: v.optional(
    v.intersect([
      EventPatternSchema,
      v.pipe(
        v.any(),
        v.description('An event pattern to use to filter events sent to the archive.'),
      ),
    ]),
  ),
  RetentionDays: v.optional(
    v.intersect([
      RetentionDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to retain events for. Default value is 0. If set to 0, events are retained indefinitely',
        ),
      ),
    ]),
  ),
})

export type CreateArchiveRequestSchema = v.InferOutput<typeof CreateArchiveRequestSchema>

export const InvalidEventPatternExceptionSchema = v.any()

export type InvalidEventPatternExceptionSchema = v.InferOutput<
  typeof InvalidEventPatternExceptionSchema
>

export const ConnectionStateSchema = v.picklist([
  'CREATING',
  'UPDATING',
  'DELETING',
  'AUTHORIZED',
  'DEAUTHORIZED',
  'AUTHORIZING',
  'DEAUTHORIZING',
])

export type ConnectionStateSchema = v.InferOutput<typeof ConnectionStateSchema>

export const CreateConnectionResponseSchema = v.partial(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the connection that was created by the request.')),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(
        v.any(),
        v.description('The state of the connection that was created by the request.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the connection was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last updated.'),
      ),
    ]),
  }),
)

export type CreateConnectionResponseSchema = v.InferOutput<typeof CreateConnectionResponseSchema>

export const ConnectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ConnectionNameSchema = v.InferOutput<typeof ConnectionNameSchema>

export const ConnectionDescriptionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ConnectionDescriptionSchema = v.InferOutput<typeof ConnectionDescriptionSchema>

export const ConnectionAuthorizationTypeSchema = v.picklist([
  'BASIC',
  'OAUTH_CLIENT_CREDENTIALS',
  'API_KEY',
])

export type ConnectionAuthorizationTypeSchema = v.InferOutput<
  typeof ConnectionAuthorizationTypeSchema
>

export const AuthHeaderParametersSchema = v.pipe(
  v.string(),
  v.regex(/^[ \t]*[^\x00-\x1F:\x7F]+([ \t]+[^\x00-\x1F:\x7F]+)*[ \t]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type AuthHeaderParametersSchema = v.InferOutput<typeof AuthHeaderParametersSchema>

export const CreateConnectionBasicAuthRequestParametersSchema = v.pipe(
  v.object({
    Username: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(v.any(), v.description('The user name to use for Basic authorization.')),
    ]),
    Password: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(
        v.any(),
        v.description('The password associated with the user name to use for Basic authorization.'),
      ),
    ]),
  }),
  v.description('Contains the Basic authorization parameters to use for the connection.'),
)

export type CreateConnectionBasicAuthRequestParametersSchema = v.InferOutput<
  typeof CreateConnectionBasicAuthRequestParametersSchema
>

export const CreateConnectionOAuthClientRequestParametersSchema = v.pipe(
  v.object({
    ClientID: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(
        v.any(),
        v.description('The client ID to use for OAuth authorization for the connection.'),
      ),
    ]),
    ClientSecret: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The client secret associated with the client ID to use for OAuth authorization for the connection.',
        ),
      ),
    ]),
  }),
  v.description('Contains the Basic authorization parameters to use for the connection.'),
)

export type CreateConnectionOAuthClientRequestParametersSchema = v.InferOutput<
  typeof CreateConnectionOAuthClientRequestParametersSchema
>

export const ConnectionOAuthHttpMethodSchema = v.picklist(['GET', 'POST', 'PUT'])

export type ConnectionOAuthHttpMethodSchema = v.InferOutput<typeof ConnectionOAuthHttpMethodSchema>

export const HeaderKeySchema = v.pipe(
  v.string(),
  v.regex(/^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$/),
  v.maxCodePoints(512),
)

export type HeaderKeySchema = v.InferOutput<typeof HeaderKeySchema>

export const HeaderValueSchema = v.pipe(
  v.string(),
  v.regex(/^[ \t]*[\x20-\x7E]+([ \t]+[\x20-\x7E]+)*[ \t]*$/),
  v.maxCodePoints(512),
)

export type HeaderValueSchema = v.InferOutput<typeof HeaderValueSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const ConnectionHeaderParameterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        HeaderKeySchema,
        v.pipe(v.any(), v.description('The key for the parameter.')),
      ]),
      Value: v.intersect([
        HeaderValueSchema,
        v.pipe(v.any(), v.description('The value associated with the key.')),
      ]),
      IsValueSecret: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specified whether the value is a secret.')),
      ]),
    }),
  ),
  v.description(
    'Additional parameter included in the header. You can include up to 100 additional header parameters per request. An event payload cannot exceed 64 KB.',
  ),
)

export type ConnectionHeaderParameterSchema = v.InferOutput<typeof ConnectionHeaderParameterSchema>

export const ConnectionHeaderParametersListSchema = v.pipe(
  v.array(ConnectionHeaderParameterSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ConnectionHeaderParametersListSchema = v.InferOutput<
  typeof ConnectionHeaderParametersListSchema
>

export const QueryStringKeySchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x1F\x7F]+/),
  v.maxCodePoints(512),
)

export type QueryStringKeySchema = v.InferOutput<typeof QueryStringKeySchema>

export const QueryStringValueSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F]+/),
  v.maxCodePoints(512),
)

export type QueryStringValueSchema = v.InferOutput<typeof QueryStringValueSchema>

export const ConnectionQueryStringParameterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        QueryStringKeySchema,
        v.pipe(v.any(), v.description('The key for a query string parameter.')),
      ]),
      Value: v.intersect([
        QueryStringValueSchema,
        v.pipe(
          v.any(),
          v.description('The value associated with the key for the query string parameter.'),
        ),
      ]),
      IsValueSecret: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the value is secret.')),
      ]),
    }),
  ),
  v.description(
    'Additional query string parameter for the connection. You can include up to 100 additional query string parameters per request. Each additional parameter counts towards the event payload size, which cannot exceed 64 KB.',
  ),
)

export type ConnectionQueryStringParameterSchema = v.InferOutput<
  typeof ConnectionQueryStringParameterSchema
>

export const ConnectionQueryStringParametersListSchema = v.pipe(
  v.array(ConnectionQueryStringParameterSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ConnectionQueryStringParametersListSchema = v.InferOutput<
  typeof ConnectionQueryStringParametersListSchema
>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const ConnectionBodyParameterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key for the parameter.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value associated with the key.')),
      ]),
      IsValueSecret: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specified whether the value is secret.')),
      ]),
    }),
  ),
  v.description(
    'Additional parameter included in the body. You can include up to 100 additional body parameters per request. An event payload cannot exceed 64 KB.',
  ),
)

export type ConnectionBodyParameterSchema = v.InferOutput<typeof ConnectionBodyParameterSchema>

export const ConnectionBodyParametersListSchema = v.pipe(
  v.array(ConnectionBodyParameterSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ConnectionBodyParametersListSchema = v.InferOutput<
  typeof ConnectionBodyParametersListSchema
>

export const ConnectionHttpParametersSchema = v.pipe(
  v.partial(
    v.object({
      HeaderParameters: v.intersect([
        ConnectionHeaderParametersListSchema,
        v.pipe(v.any(), v.description('Contains additional header parameters for the connection.')),
      ]),
      QueryStringParameters: v.intersect([
        ConnectionQueryStringParametersListSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional query string parameters for the connection.'),
        ),
      ]),
      BodyParameters: v.intersect([
        ConnectionBodyParametersListSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional body string parameters for the connection.'),
        ),
      ]),
    }),
  ),
  v.description('Contains additional parameters for the connection.'),
)

export type ConnectionHttpParametersSchema = v.InferOutput<typeof ConnectionHttpParametersSchema>

export const CreateConnectionOAuthRequestParametersSchema = v.pipe(
  v.object({
    ClientParameters: v.intersect([
      CreateConnectionOAuthClientRequestParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>CreateConnectionOAuthClientRequestParameters</code> object that contains the client parameters for OAuth authorization.',
        ),
      ),
    ]),
    AuthorizationEndpoint: v.intersect([
      HttpsEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
        ),
      ),
    ]),
    HttpMethod: v.intersect([
      ConnectionOAuthHttpMethodSchema,
      v.pipe(v.any(), v.description('The method to use for the authorization request.')),
    ]),
    OAuthHttpParameters: v.optional(
      v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ConnectionHttpParameters</code> object that contains details about the additional parameters to use for the connection.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the OAuth authorization parameters to use for the connection.'),
)

export type CreateConnectionOAuthRequestParametersSchema = v.InferOutput<
  typeof CreateConnectionOAuthRequestParametersSchema
>

export const CreateConnectionApiKeyAuthRequestParametersSchema = v.pipe(
  v.object({
    ApiKeyName: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(v.any(), v.description('The name of the API key to use for authorization.')),
    ]),
    ApiKeyValue: v.intersect([
      AuthHeaderParametersSchema,
      v.pipe(v.any(), v.description('The value for the API key to use for authorization.')),
    ]),
  }),
  v.description('Contains the API key authorization parameters for the connection.'),
)

export type CreateConnectionApiKeyAuthRequestParametersSchema = v.InferOutput<
  typeof CreateConnectionApiKeyAuthRequestParametersSchema
>

export const CreateConnectionAuthRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      BasicAuthParameters: v.intersect([
        CreateConnectionBasicAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CreateConnectionBasicAuthRequestParameters</code> object that contains the Basic authorization parameters to use for the connection.',
          ),
        ),
      ]),
      OAuthParameters: v.intersect([
        CreateConnectionOAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CreateConnectionOAuthRequestParameters</code> object that contains the OAuth authorization parameters to use for the connection.',
          ),
        ),
      ]),
      ApiKeyAuthParameters: v.intersect([
        CreateConnectionApiKeyAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CreateConnectionApiKeyAuthRequestParameters</code> object that contains the API key authorization parameters to use for the connection.',
          ),
        ),
      ]),
      InvocationHttpParameters: v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ConnectionHttpParameters</code> object that contains the API key authorization parameters to use for the connection. Note that if you include additional parameters for the target of a rule via <code>HttpParameters</code>, including query strings, the parameters added for the connection take precedence.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the authorization parameters for the connection.'),
)

export type CreateConnectionAuthRequestParametersSchema = v.InferOutput<
  typeof CreateConnectionAuthRequestParametersSchema
>

export const CreateConnectionRequestSchema = v.object({
  Name: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name for the connection to create.')),
  ]),
  Description: v.optional(
    v.intersect([
      ConnectionDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the connection to create.')),
    ]),
  ),
  AuthorizationType: v.intersect([
    ConnectionAuthorizationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of authorization to use for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
      ),
    ),
  ]),
  AuthParameters: v.intersect([
    CreateConnectionAuthRequestParametersSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>CreateConnectionAuthRequestParameters</code> object that contains the authorization parameters to use to authorize with the endpoint. ',
      ),
    ),
  ]),
})

export type CreateConnectionRequestSchema = v.InferOutput<typeof CreateConnectionRequestSchema>

export const EndpointNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EndpointNameSchema = v.InferOutput<typeof EndpointNameSchema>

export const EndpointArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:endpoint\/[\/\.\-_A-Za-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type EndpointArnSchema = v.InferOutput<typeof EndpointArnSchema>

export const HealthCheckSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws([a-z]|\-)*:route53:::healthcheck\/[\-a-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type HealthCheckSchema = v.InferOutput<typeof HealthCheckSchema>

export const PrimarySchema = v.pipe(
  v.object({
    HealthCheck: v.intersect([
      HealthCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the health check used by the endpoint to determine whether failover is triggered.',
        ),
      ),
    ]),
  }),
  v.description('The primary Region of the endpoint.'),
)

export type PrimarySchema = v.InferOutput<typeof PrimarySchema>

export const RouteSchema = v.pipe(
  v.string(),
  v.regex(/^[\-a-z0-9]+$/),
  v.minCodePoints(9),
  v.maxCodePoints(20),
)

export type RouteSchema = v.InferOutput<typeof RouteSchema>

export const SecondarySchema = v.pipe(
  v.object({
    Route: v.intersect([
      RouteSchema,
      v.pipe(v.any(), v.description('Defines the secondary Region.')),
    ]),
  }),
  v.description(
    'The secondary Region that processes events when failover is triggered or replication is enabled.',
  ),
)

export type SecondarySchema = v.InferOutput<typeof SecondarySchema>

export const FailoverConfigSchema = v.pipe(
  v.object({
    Primary: v.intersect([
      PrimarySchema,
      v.pipe(v.any(), v.description('The main Region of the endpoint.')),
    ]),
    Secondary: v.intersect([
      SecondarySchema,
      v.pipe(
        v.any(),
        v.description(
          'The Region that events are routed to when failover is triggered or event replication is enabled.',
        ),
      ),
    ]),
  }),
  v.description(
    "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
  ),
)

export type FailoverConfigSchema = v.InferOutput<typeof FailoverConfigSchema>

export const RoutingConfigSchema = v.pipe(
  v.object({
    FailoverConfig: v.intersect([
      FailoverConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
        ),
      ),
    ]),
  }),
  v.description('The routing configuration of the endpoint.'),
)

export type RoutingConfigSchema = v.InferOutput<typeof RoutingConfigSchema>

export const ReplicationStateSchema = v.picklist(['ENABLED', 'DISABLED'])

export type ReplicationStateSchema = v.InferOutput<typeof ReplicationStateSchema>

export const ReplicationConfigSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        ReplicationStateSchema,
        v.pipe(v.any(), v.description('The state of event replication.')),
      ]),
    }),
  ),
  v.description('Endpoints can replicate all events to the secondary Region.'),
)

export type ReplicationConfigSchema = v.InferOutput<typeof ReplicationConfigSchema>

export const NonPartnerEventBusArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[a-z-]*:events:[a-z]{2}-[a-z-]+-\d+:\d{12}:event-bus\/[\w.-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type NonPartnerEventBusArnSchema = v.InferOutput<typeof NonPartnerEventBusArnSchema>

export const EndpointEventBusSchema = v.pipe(
  v.object({
    EventBusArn: v.intersect([
      NonPartnerEventBusArnSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus the endpoint is associated with.')),
    ]),
  }),
  v.description('The event buses the endpoint is associated with.'),
)

export type EndpointEventBusSchema = v.InferOutput<typeof EndpointEventBusSchema>

export const EndpointEventBusListSchema = v.pipe(v.array(EndpointEventBusSchema), v.length(2))

export type EndpointEventBusListSchema = v.InferOutput<typeof EndpointEventBusListSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[a-z-]*:iam::\d{12}:role\/[\w+=,.@\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IamRoleArnSchema = v.InferOutput<typeof IamRoleArnSchema>

export const EndpointStateSchema = v.picklist([
  'ACTIVE',
  'CREATING',
  'UPDATING',
  'DELETING',
  'CREATE_FAILED',
  'UPDATE_FAILED',
  'DELETE_FAILED',
])

export type EndpointStateSchema = v.InferOutput<typeof EndpointStateSchema>

export const CreateEndpointResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      EndpointNameSchema,
      v.pipe(v.any(), v.description('The name of the endpoint that was created by this request.')),
    ]),
    Arn: v.intersect([
      EndpointArnSchema,
      v.pipe(v.any(), v.description('The ARN of the endpoint that was created by this request.')),
    ]),
    RoutingConfig: v.intersect([
      RoutingConfigSchema,
      v.pipe(v.any(), v.description('The routing configuration defined by this request.')),
    ]),
    ReplicationConfig: v.intersect([
      ReplicationConfigSchema,
      v.pipe(
        v.any(),
        v.description('Whether event replication was enabled or disabled by this request.'),
      ),
    ]),
    EventBuses: v.intersect([
      EndpointEventBusListSchema,
      v.pipe(v.any(), v.description('The event buses used by this request.')),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the role used by event replication for this request.'),
      ),
    ]),
    State: v.intersect([
      EndpointStateSchema,
      v.pipe(v.any(), v.description('The state of the endpoint that was created by this request.')),
    ]),
  }),
)

export type CreateEndpointResponseSchema = v.InferOutput<typeof CreateEndpointResponseSchema>

export const EndpointDescriptionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type EndpointDescriptionSchema = v.InferOutput<typeof EndpointDescriptionSchema>

export const CreateEndpointRequestSchema = v.object({
  Name: v.intersect([
    EndpointNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the global endpoint. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      EndpointDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the global endpoint.')),
    ]),
  ),
  RoutingConfig: v.intersect([
    RoutingConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Configure the routing policy, including the health check and secondary Region..',
      ),
    ),
  ]),
  ReplicationConfig: v.optional(
    v.intersect([
      ReplicationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "Enable or disable event replication. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
        ),
      ),
    ]),
  ),
  EventBuses: v.intersect([
    EndpointEventBusListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Define the event buses used. </p> <important> <p>The names of the event buses must be identical in each Region.</p> </important>',
      ),
    ),
  ]),
  RoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(v.any(), v.description('The ARN of the role used for replication.')),
    ]),
  ),
})

export type CreateEndpointRequestSchema = v.InferOutput<typeof CreateEndpointRequestSchema>

export const CreateEventBusResponseSchema = v.partial(
  v.object({
    EventBusArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the new event bus.')),
    ]),
  }),
)

export type CreateEventBusResponseSchema = v.InferOutput<typeof CreateEventBusResponseSchema>

export const EventBusNameSchema = v.pipe(
  v.string(),
  v.regex(/[\/\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EventBusNameSchema = v.InferOutput<typeof EventBusNameSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The value for the specified tag key.')),
    ]),
  }),
  v.description(
    'A key-value pair associated with an Amazon Web Services resource. In EventBridge, rules and event buses support tagging.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const CreateEventBusRequestSchema = v.object({
  Name: v.intersect([
    EventBusNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the new event bus. </p> <p>Custom event bus names can't contain the <code>/</code> character, but you can use the <code>/</code> character in partner event bus names. In addition, for partner event buses, the name must exactly match the name of the partner event source that this event bus is matched to.</p> <p>You can't use the name <code>default</code> for a custom event bus, as this name is already used for your account's default event bus.</p>",
      ),
    ),
  ]),
  EventSourceName: v.optional(
    v.intersect([
      EventSourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags to associate with the event bus.')),
    ]),
  ),
})

export type CreateEventBusRequestSchema = v.InferOutput<typeof CreateEventBusRequestSchema>

export const CreatePartnerEventSourceResponseSchema = v.partial(
  v.object({
    EventSourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the partner event source.')),
    ]),
  }),
)

export type CreatePartnerEventSourceResponseSchema = v.InferOutput<
  typeof CreatePartnerEventSourceResponseSchema
>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12))

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const CreatePartnerEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the partner event source. This name must be unique and must be in the format <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code>. The Amazon Web Services account that wants to use this partner event source must create a partner event bus with a name that matches the name of the partner event source.',
      ),
    ),
  ]),
  Account: v.intersect([
    AccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account ID that is permitted to create a matching partner event bus for this partner event source.',
      ),
    ),
  ]),
})

export type CreatePartnerEventSourceRequestSchema = v.InferOutput<
  typeof CreatePartnerEventSourceRequestSchema
>

export const DeactivateEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(v.any(), v.description('The name of the partner event source to deactivate.')),
  ]),
})

export type DeactivateEventSourceRequestSchema = v.InferOutput<
  typeof DeactivateEventSourceRequestSchema
>

export const DeauthorizeConnectionResponseSchema = v.partial(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the connection that authorization was removed from.'),
      ),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(v.any(), v.description('The state of the connection.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the connection was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last updated.'),
      ),
    ]),
    LastAuthorizedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last authorized.'),
      ),
    ]),
  }),
)

export type DeauthorizeConnectionResponseSchema = v.InferOutput<
  typeof DeauthorizeConnectionResponseSchema
>

export const DeauthorizeConnectionRequestSchema = v.object({
  Name: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the connection to remove authorization from.')),
  ]),
})

export type DeauthorizeConnectionRequestSchema = v.InferOutput<
  typeof DeauthorizeConnectionRequestSchema
>

export const DeleteApiDestinationResponseSchema = v.partial(v.object({}))

export type DeleteApiDestinationResponseSchema = v.InferOutput<
  typeof DeleteApiDestinationResponseSchema
>

export const DeleteApiDestinationRequestSchema = v.object({
  Name: v.intersect([
    ApiDestinationNameSchema,
    v.pipe(v.any(), v.description('The name of the destination to delete.')),
  ]),
})

export type DeleteApiDestinationRequestSchema = v.InferOutput<
  typeof DeleteApiDestinationRequestSchema
>

export const DeleteArchiveResponseSchema = v.partial(v.object({}))

export type DeleteArchiveResponseSchema = v.InferOutput<typeof DeleteArchiveResponseSchema>

export const DeleteArchiveRequestSchema = v.object({
  ArchiveName: v.intersect([
    ArchiveNameSchema,
    v.pipe(v.any(), v.description('The name of the archive to delete.')),
  ]),
})

export type DeleteArchiveRequestSchema = v.InferOutput<typeof DeleteArchiveRequestSchema>

export const DeleteConnectionResponseSchema = v.partial(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the connection that was deleted.')),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(v.any(), v.description('The state of the connection before it was deleted.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the connection was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A time stamp for the time that the connection was last modified before it was deleted.',
        ),
      ),
    ]),
    LastAuthorizedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A time stamp for the time that the connection was last authorized before it wa deleted.',
        ),
      ),
    ]),
  }),
)

export type DeleteConnectionResponseSchema = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = v.object({
  Name: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the connection to delete.')),
  ]),
})

export type DeleteConnectionRequestSchema = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteEndpointResponseSchema = v.partial(v.object({}))

export type DeleteEndpointResponseSchema = v.InferOutput<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = v.object({
  Name: v.intersect([
    EndpointNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the endpoint you want to delete. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>..',
      ),
    ),
  ]),
})

export type DeleteEndpointRequestSchema = v.InferOutput<typeof DeleteEndpointRequestSchema>

export const DeleteEventBusRequestSchema = v.object({
  Name: v.intersect([
    EventBusNameSchema,
    v.pipe(v.any(), v.description('The name of the event bus to delete.')),
  ]),
})

export type DeleteEventBusRequestSchema = v.InferOutput<typeof DeleteEventBusRequestSchema>

export const DeletePartnerEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(v.any(), v.description('The name of the event source to delete.')),
  ]),
  Account: v.intersect([
    AccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account ID of the Amazon Web Services customer that the event source was created for.',
      ),
    ),
  ]),
})

export type DeletePartnerEventSourceRequestSchema = v.InferOutput<
  typeof DeletePartnerEventSourceRequestSchema
>

export const RuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RuleNameSchema = v.InferOutput<typeof RuleNameSchema>

export const EventBusNameOrArnSchema = v.pipe(
  v.string(),
  v.regex(
    /(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\/\.\-_A-Za-z0-9]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type EventBusNameOrArnSchema = v.InferOutput<typeof EventBusNameOrArnSchema>

export const DeleteRuleRequestSchema = v.object({
  Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to delete the rule. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        ),
      ),
    ]),
  ),
})

export type DeleteRuleRequestSchema = v.InferOutput<typeof DeleteRuleRequestSchema>

export const ManagedRuleExceptionSchema = v.any()

export type ManagedRuleExceptionSchema = v.InferOutput<typeof ManagedRuleExceptionSchema>

export const DescribeApiDestinationResponseSchema = v.partial(
  v.object({
    ApiDestinationArn: v.intersect([
      ApiDestinationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the API destination retrieved.')),
    ]),
    Name: v.intersect([
      ApiDestinationNameSchema,
      v.pipe(v.any(), v.description('The name of the API destination retrieved.')),
    ]),
    Description: v.intersect([
      ApiDestinationDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the API destination retrieved.')),
    ]),
    ApiDestinationState: v.intersect([
      ApiDestinationStateSchema,
      v.pipe(v.any(), v.description('The state of the API destination retrieved.')),
    ]),
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the connection specified for the API destination retrieved.'),
      ),
    ]),
    InvocationEndpoint: v.intersect([
      HttpsEndpointSchema,
      v.pipe(v.any(), v.description('The URL to use to connect to the HTTP endpoint.')),
    ]),
    HttpMethod: v.intersect([
      ApiDestinationHttpMethodSchema,
      v.pipe(v.any(), v.description('The method to use to connect to the HTTP endpoint.')),
    ]),
    InvocationRateLimitPerSecond: v.intersect([
      ApiDestinationInvocationRateLimitPerSecondSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of invocations per second to specified for the API destination. Note that if you set the invocation rate maximum to a value lower the rate necessary to send all events received on to the destination HTTP endpoint, some events may not be delivered within the 24-hour retry window. If you plan to set the rate lower than the rate necessary to deliver all events, consider using a dead-letter queue to catch events that are not delivered within 24 hours.',
        ),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the API destination was created.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the API destination was last modified.'),
      ),
    ]),
  }),
)

export type DescribeApiDestinationResponseSchema = v.InferOutput<
  typeof DescribeApiDestinationResponseSchema
>

export const DescribeApiDestinationRequestSchema = v.object({
  Name: v.intersect([
    ApiDestinationNameSchema,
    v.pipe(v.any(), v.description('The name of the API destination to retrieve.')),
  ]),
})

export type DescribeApiDestinationRequestSchema = v.InferOutput<
  typeof DescribeApiDestinationRequestSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const DescribeArchiveResponseSchema = v.partial(
  v.object({
    ArchiveArn: v.intersect([
      ArchiveArnSchema,
      v.pipe(v.any(), v.description('The ARN of the archive.')),
    ]),
    ArchiveName: v.intersect([
      ArchiveNameSchema,
      v.pipe(v.any(), v.description('The name of the archive.')),
    ]),
    EventSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the event source associated with the archive.')),
    ]),
    Description: v.intersect([
      ArchiveDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the archive.')),
    ]),
    EventPattern: v.intersect([
      EventPatternSchema,
      v.pipe(
        v.any(),
        v.description('The event pattern used to filter events sent to the archive.'),
      ),
    ]),
    State: v.intersect([
      ArchiveStateSchema,
      v.pipe(v.any(), v.description('The state of the archive.')),
    ]),
    StateReason: v.intersect([
      ArchiveStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the archive is in the state.')),
    ]),
    RetentionDays: v.intersect([
      RetentionDaysSchema,
      v.pipe(v.any(), v.description('The number of days to retain events for in the archive.')),
    ]),
    SizeBytes: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The size of the archive in bytes.')),
    ]),
    EventCount: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of events in the archive.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the archive was created.')),
    ]),
  }),
)

export type DescribeArchiveResponseSchema = v.InferOutput<typeof DescribeArchiveResponseSchema>

export const DescribeArchiveRequestSchema = v.object({
  ArchiveName: v.intersect([
    ArchiveNameSchema,
    v.pipe(v.any(), v.description('The name of the archive to retrieve.')),
  ]),
})

export type DescribeArchiveRequestSchema = v.InferOutput<typeof DescribeArchiveRequestSchema>

export const ConnectionStateReasonSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ConnectionStateReasonSchema = v.InferOutput<typeof ConnectionStateReasonSchema>

export const SecretsManagerSecretArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws([a-z]|\-)*:secretsmanager:([a-z]|\d|\-)*:([0-9]{12})?:secret:[\/_+=\.@\-A-Za-z0-9]+$/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type SecretsManagerSecretArnSchema = v.InferOutput<typeof SecretsManagerSecretArnSchema>

export const ConnectionBasicAuthResponseParametersSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(v.any(), v.description('The user name to use for Basic authorization.')),
      ]),
    }),
  ),
  v.description(
    'Contains the authorization parameters for the connection if Basic is specified as the authorization type.',
  ),
)

export type ConnectionBasicAuthResponseParametersSchema = v.InferOutput<
  typeof ConnectionBasicAuthResponseParametersSchema
>

export const ConnectionOAuthClientResponseParametersSchema = v.pipe(
  v.partial(
    v.object({
      ClientID: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(
          v.any(),
          v.description('The client ID associated with the response to the connection request.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the client response parameters for the connection when OAuth is specified as the authorization type.',
  ),
)

export type ConnectionOAuthClientResponseParametersSchema = v.InferOutput<
  typeof ConnectionOAuthClientResponseParametersSchema
>

export const ConnectionOAuthResponseParametersSchema = v.pipe(
  v.partial(
    v.object({
      ClientParameters: v.intersect([
        ConnectionOAuthClientResponseParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ConnectionOAuthClientResponseParameters</code> object that contains details about the client parameters returned when OAuth is specified as the authorization type.',
          ),
        ),
      ]),
      AuthorizationEndpoint: v.intersect([
        HttpsEndpointSchema,
        v.pipe(v.any(), v.description('The URL to the HTTP endpoint that authorized the request.')),
      ]),
      HttpMethod: v.intersect([
        ConnectionOAuthHttpMethodSchema,
        v.pipe(v.any(), v.description('The method used to connect to the HTTP endpoint.')),
      ]),
      OAuthHttpParameters: v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description('The additional HTTP parameters used for the OAuth authorization request.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response parameters when OAuth is specified as the authorization type.',
  ),
)

export type ConnectionOAuthResponseParametersSchema = v.InferOutput<
  typeof ConnectionOAuthResponseParametersSchema
>

export const ConnectionApiKeyAuthResponseParametersSchema = v.pipe(
  v.partial(
    v.object({
      ApiKeyName: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the header to use for the <code>APIKeyValue</code> used for authorization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the authorization parameters for the connection if API Key is specified as the authorization type.',
  ),
)

export type ConnectionApiKeyAuthResponseParametersSchema = v.InferOutput<
  typeof ConnectionApiKeyAuthResponseParametersSchema
>

export const ConnectionAuthResponseParametersSchema = v.pipe(
  v.partial(
    v.object({
      BasicAuthParameters: v.intersect([
        ConnectionBasicAuthResponseParametersSchema,
        v.pipe(v.any(), v.description('The authorization parameters for Basic authorization.')),
      ]),
      OAuthParameters: v.intersect([
        ConnectionOAuthResponseParametersSchema,
        v.pipe(v.any(), v.description('The OAuth parameters to use for authorization.')),
      ]),
      ApiKeyAuthParameters: v.intersect([
        ConnectionApiKeyAuthResponseParametersSchema,
        v.pipe(v.any(), v.description('The API Key parameters to use for authorization.')),
      ]),
      InvocationHttpParameters: v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional parameters for the connection that are passed through with every invocation to the HTTP endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the authorization parameters to use for the connection.'),
)

export type ConnectionAuthResponseParametersSchema = v.InferOutput<
  typeof ConnectionAuthResponseParametersSchema
>

export const DescribeConnectionResponseSchema = v.partial(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the connection retrieved.')),
    ]),
    Name: v.intersect([
      ConnectionNameSchema,
      v.pipe(v.any(), v.description('The name of the connection retrieved.')),
    ]),
    Description: v.intersect([
      ConnectionDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the connection retrieved.')),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(v.any(), v.description('The state of the connection retrieved.')),
    ]),
    StateReason: v.intersect([
      ConnectionStateReasonSchema,
      v.pipe(
        v.any(),
        v.description('The reason that the connection is in the current connection state.'),
      ),
    ]),
    AuthorizationType: v.intersect([
      ConnectionAuthorizationTypeSchema,
      v.pipe(v.any(), v.description('The type of authorization specified for the connection.')),
    ]),
    SecretArn: v.intersect([
      SecretsManagerSecretArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the secret created from the authorization parameters specified for the connection.',
        ),
      ),
    ]),
    AuthParameters: v.intersect([
      ConnectionAuthResponseParametersSchema,
      v.pipe(v.any(), v.description('The parameters to use for authorization for the connection.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the connection was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last modified.'),
      ),
    ]),
    LastAuthorizedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last authorized.'),
      ),
    ]),
  }),
)

export type DescribeConnectionResponseSchema = v.InferOutput<
  typeof DescribeConnectionResponseSchema
>

export const DescribeConnectionRequestSchema = v.object({
  Name: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the connection to retrieve.')),
  ]),
})

export type DescribeConnectionRequestSchema = v.InferOutput<typeof DescribeConnectionRequestSchema>

export const EndpointIdSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9\-]+[\.][A-Za-z0-9\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type EndpointIdSchema = v.InferOutput<typeof EndpointIdSchema>

export const EndpointUrlSchema = v.pipe(
  v.string(),
  v.regex(/^(https:\/\/)?[\.\-a-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EndpointUrlSchema = v.InferOutput<typeof EndpointUrlSchema>

export const EndpointStateReasonSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type EndpointStateReasonSchema = v.InferOutput<typeof EndpointStateReasonSchema>

export const DescribeEndpointResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      EndpointNameSchema,
      v.pipe(v.any(), v.description('The name of the endpoint you asked for information about.')),
    ]),
    Description: v.intersect([
      EndpointDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the endpoint you asked for information about.'),
      ),
    ]),
    Arn: v.intersect([
      EndpointArnSchema,
      v.pipe(v.any(), v.description('The ARN of the endpoint you asked for information about.')),
    ]),
    RoutingConfig: v.intersect([
      RoutingConfigSchema,
      v.pipe(
        v.any(),
        v.description('The routing configuration of the endpoint you asked for information about.'),
      ),
    ]),
    ReplicationConfig: v.intersect([
      ReplicationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether replication is enabled or disabled for the endpoint you asked for information about.',
        ),
      ),
    ]),
    EventBuses: v.intersect([
      EndpointEventBusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event buses being used by the endpoint you asked for information about.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the role used by the endpoint you asked for information about.'),
      ),
    ]),
    EndpointId: v.intersect([
      EndpointIdSchema,
      v.pipe(v.any(), v.description('The ID of the endpoint you asked for information about.')),
    ]),
    EndpointUrl: v.intersect([
      EndpointUrlSchema,
      v.pipe(v.any(), v.description('The URL of the endpoint you asked for information about.')),
    ]),
    State: v.intersect([
      EndpointStateSchema,
      v.pipe(
        v.any(),
        v.description('The current state of the endpoint you asked for information about.'),
      ),
    ]),
    StateReason: v.intersect([
      EndpointStateReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason the endpoint you asked for information about is in its current state.',
        ),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time the endpoint you asked for information about was created.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The last time the endpoint you asked for information about was modified.'),
      ),
    ]),
  }),
)

export type DescribeEndpointResponseSchema = v.InferOutput<typeof DescribeEndpointResponseSchema>

export const HomeRegionSchema = v.pipe(
  v.string(),
  v.regex(/^[\-a-z0-9]+$/),
  v.minCodePoints(9),
  v.maxCodePoints(20),
)

export type HomeRegionSchema = v.InferOutput<typeof HomeRegionSchema>

export const DescribeEndpointRequestSchema = v.object({
  Name: v.intersect([
    EndpointNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the endpoint you want to get information about. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      ),
    ),
  ]),
  HomeRegion: v.optional(
    v.intersect([
      HomeRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The primary Region of the endpoint you want to get information about. For example <code>"HomeRegion": "us-east-1"</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeEndpointRequestSchema = v.InferOutput<typeof DescribeEndpointRequestSchema>

export const DescribeEventBusResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the event bus. Currently, this is always <code>default</code>.'),
      ),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the account permitted to write events to the current account.',
        ),
      ),
    ]),
    Policy: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The policy that enables the external account to send events to your account.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventBusResponseSchema = v.InferOutput<typeof DescribeEventBusResponseSchema>

export const DescribeEventBusRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus to show details for. If you omit this, the default event bus is displayed.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventBusRequestSchema = v.InferOutput<typeof DescribeEventBusRequestSchema>

export const EventSourceStateSchema = v.picklist(['PENDING', 'ACTIVE', 'DELETED'])

export type EventSourceStateSchema = v.InferOutput<typeof EventSourceStateSchema>

export const DescribeEventSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the partner event source.')),
    ]),
    CreatedBy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the SaaS partner that created the event source.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time that the event source was created.')),
    ]),
    ExpirationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the event source will expire if you do not create a matching event bus.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the partner event source.')),
    ]),
    State: v.intersect([
      EventSourceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
        ),
      ),
    ]),
  }),
)

export type DescribeEventSourceResponseSchema = v.InferOutput<
  typeof DescribeEventSourceResponseSchema
>

export const DescribeEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the partner event source to display the details of.'),
    ),
  ]),
})

export type DescribeEventSourceRequestSchema = v.InferOutput<
  typeof DescribeEventSourceRequestSchema
>

export const DescribePartnerEventSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event source.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the event source.')),
    ]),
  }),
)

export type DescribePartnerEventSourceResponseSchema = v.InferOutput<
  typeof DescribePartnerEventSourceResponseSchema
>

export const DescribePartnerEventSourceRequestSchema = v.object({
  Name: v.intersect([
    EventSourceNameSchema,
    v.pipe(v.any(), v.description('The name of the event source to display.')),
  ]),
})

export type DescribePartnerEventSourceRequestSchema = v.InferOutput<
  typeof DescribePartnerEventSourceRequestSchema
>

export const ReplayDescriptionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type ReplayDescriptionSchema = v.InferOutput<typeof ReplayDescriptionSchema>

export const ReplayDestinationFiltersSchema = v.array(ArnSchema)

export type ReplayDestinationFiltersSchema = v.InferOutput<typeof ReplayDestinationFiltersSchema>

export const ReplayDestinationSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the event bus to replay event to. You can replay events only to the event bus specified to create the archive.',
        ),
      ),
    ]),
    FilterArns: v.optional(
      v.intersect([
        ReplayDestinationFiltersSchema,
        v.pipe(v.any(), v.description('A list of ARNs for rules to replay events to.')),
      ]),
    ),
  }),
  v.description('A <code>ReplayDestination</code> object that contains details about a replay.'),
)

export type ReplayDestinationSchema = v.InferOutput<typeof ReplayDestinationSchema>

export const DescribeReplayResponseSchema = v.partial(
  v.object({
    ReplayName: v.intersect([
      ReplayNameSchema,
      v.pipe(v.any(), v.description('The name of the replay.')),
    ]),
    ReplayArn: v.intersect([
      ReplayArnSchema,
      v.pipe(v.any(), v.description('The ARN of the replay.')),
    ]),
    Description: v.intersect([
      ReplayDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the replay.')),
    ]),
    State: v.intersect([
      ReplayStateSchema,
      v.pipe(v.any(), v.description('The current state of the replay.')),
    ]),
    StateReason: v.intersect([
      ReplayStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the replay is in the current state.')),
    ]),
    EventSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the archive events were replayed from.')),
    ]),
    Destination: v.intersect([
      ReplayDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ReplayDestination</code> object that contains details about the replay.',
        ),
      ),
    ]),
    EventStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time stamp of the first event that was last replayed from the archive.'),
      ),
    ]),
    EventEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time stamp for the last event that was replayed from the archive.'),
      ),
    ]),
    EventLastReplayedTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time that the event was last replayed.')),
    ]),
    ReplayStartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the replay started.')),
    ]),
    ReplayEndTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the replay stopped.')),
    ]),
  }),
)

export type DescribeReplayResponseSchema = v.InferOutput<typeof DescribeReplayResponseSchema>

export const DescribeReplayRequestSchema = v.object({
  ReplayName: v.intersect([
    ReplayNameSchema,
    v.pipe(v.any(), v.description('The name of the replay to retrieve.')),
  ]),
})

export type DescribeReplayRequestSchema = v.InferOutput<typeof DescribeReplayRequestSchema>

export const RuleArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type RuleArnSchema = v.InferOutput<typeof RuleArnSchema>

export const ScheduleExpressionSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type ScheduleExpressionSchema = v.InferOutput<typeof ScheduleExpressionSchema>

export const RuleStateSchema = v.picklist(['ENABLED', 'DISABLED'])

export type RuleStateSchema = v.InferOutput<typeof RuleStateSchema>

export const RuleDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(512))

export type RuleDescriptionSchema = v.InferOutput<typeof RuleDescriptionSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type RoleArnSchema = v.InferOutput<typeof RoleArnSchema>

export const ManagedBySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ManagedBySchema = v.InferOutput<typeof ManagedBySchema>

export const CreatedBySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type CreatedBySchema = v.InferOutput<typeof CreatedBySchema>

export const DescribeRuleResponseSchema = v.partial(
  v.object({
    Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
    Arn: v.intersect([
      RuleArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
    ]),
    EventPattern: v.intersect([
      EventPatternSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        ),
      ),
    ]),
    ScheduleExpression: v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)".',
        ),
      ),
    ]),
    State: v.intersect([
      RuleStateSchema,
      v.pipe(v.any(), v.description('Specifies whether the rule is enabled or disabled.')),
    ]),
    Description: v.intersect([
      RuleDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the rule.')),
    ]),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the IAM role associated with the rule.'),
      ),
    ]),
    ManagedBy: v.intersect([
      ManagedBySchema,
      v.pipe(
        v.any(),
        v.description(
          'If this is a managed rule, created by an Amazon Web Services service on your behalf, this field displays the principal name of the Amazon Web Services service that created the rule.',
        ),
      ),
    ]),
    EventBusName: v.intersect([
      EventBusNameSchema,
      v.pipe(v.any(), v.description('The name of the event bus associated with the rule.')),
    ]),
    CreatedBy: v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description(
          'The account ID of the user that created the rule. If you use <code>PutRule</code> to put a rule on an event bus in another account, the other account is the owner of the rule, and the rule ARN includes the account ID for that account. However, the value for <code>CreatedBy</code> is the account ID as the account that created the rule in the other account.',
        ),
      ),
    ]),
  }),
)

export type DescribeRuleResponseSchema = v.InferOutput<typeof DescribeRuleResponseSchema>

export const DescribeRuleRequestSchema = v.object({
  Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
})

export type DescribeRuleRequestSchema = v.InferOutput<typeof DescribeRuleRequestSchema>

export const DisableRuleRequestSchema = v.object({
  Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
})

export type DisableRuleRequestSchema = v.InferOutput<typeof DisableRuleRequestSchema>

export const EnableRuleRequestSchema = v.object({
  Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
})

export type EnableRuleRequestSchema = v.InferOutput<typeof EnableRuleRequestSchema>

export const ApiDestinationSchema = v.pipe(
  v.partial(
    v.object({
      ApiDestinationArn: v.intersect([
        ApiDestinationArnSchema,
        v.pipe(v.any(), v.description('The ARN of the API destination.')),
      ]),
      Name: v.intersect([
        ApiDestinationNameSchema,
        v.pipe(v.any(), v.description('The name of the API destination.')),
      ]),
      ApiDestinationState: v.intersect([
        ApiDestinationStateSchema,
        v.pipe(v.any(), v.description('The state of the API destination.')),
      ]),
      ConnectionArn: v.intersect([
        ConnectionArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the connection specified for the API destination.'),
        ),
      ]),
      InvocationEndpoint: v.intersect([
        HttpsEndpointSchema,
        v.pipe(v.any(), v.description('The URL to the endpoint for the API destination.')),
      ]),
      HttpMethod: v.intersect([
        ApiDestinationHttpMethodSchema,
        v.pipe(v.any(), v.description('The method to use to connect to the HTTP endpoint.')),
      ]),
      InvocationRateLimitPerSecond: v.intersect([
        ApiDestinationInvocationRateLimitPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of invocations per second to send to the HTTP endpoint.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the API destination was created.'),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the API destination was last modified.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details about an API destination.'),
)

export type ApiDestinationSchema = v.InferOutput<typeof ApiDestinationSchema>

export const ApiDestinationResponseListSchema = v.array(ApiDestinationSchema)

export type ApiDestinationResponseListSchema = v.InferOutput<
  typeof ApiDestinationResponseListSchema
>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListApiDestinationsResponseSchema = v.partial(
  v.object({
    ApiDestinations: v.intersect([
      ApiDestinationResponseListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ApiDestination</code> objects that include information about an API destination.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent request to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListApiDestinationsResponseSchema = v.InferOutput<
  typeof ListApiDestinationsResponseSchema
>

export const LimitMax100Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type LimitMax100Schema = v.InferOutput<typeof LimitMax100Schema>

export const ListApiDestinationsRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      ApiDestinationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name prefix to filter results returned. Only API destinations with a name that starts with the prefix are returned.',
        ),
      ),
    ]),
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the connection specified for the API destination.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(
        v.any(),
        v.description('The maximum number of API destinations to include in the response.'),
      ),
    ]),
  }),
)

export type ListApiDestinationsRequestSchema = v.InferOutput<
  typeof ListApiDestinationsRequestSchema
>

export const ArchiveSchema = v.pipe(
  v.partial(
    v.object({
      ArchiveName: v.intersect([
        ArchiveNameSchema,
        v.pipe(v.any(), v.description('The name of the archive.')),
      ]),
      EventSourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the event bus associated with the archive. Only events from this event bus are sent to the archive.',
          ),
        ),
      ]),
      State: v.intersect([
        ArchiveStateSchema,
        v.pipe(v.any(), v.description('The current state of the archive.')),
      ]),
      StateReason: v.intersect([
        ArchiveStateReasonSchema,
        v.pipe(
          v.any(),
          v.description('A description for the reason that the archive is in the current state.'),
        ),
      ]),
      RetentionDays: v.intersect([
        RetentionDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days to retain events in the archive before they are deleted.',
          ),
        ),
      ]),
      SizeBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the archive, in bytes.')),
      ]),
      EventCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of events in the archive.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time stamp for the time that the archive was created.')),
      ]),
    }),
  ),
  v.description('An <code>Archive</code> object that contains details about an archive.'),
)

export type ArchiveSchema = v.InferOutput<typeof ArchiveSchema>

export const ArchiveResponseListSchema = v.array(ArchiveSchema)

export type ArchiveResponseListSchema = v.InferOutput<typeof ArchiveResponseListSchema>

export const ListArchivesResponseSchema = v.partial(
  v.object({
    Archives: v.intersect([
      ArchiveResponseListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Archive</code> objects that include details about an archive.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
  }),
)

export type ListArchivesResponseSchema = v.InferOutput<typeof ListArchivesResponseSchema>

export const ListArchivesRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      ArchiveNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name prefix to filter the archives returned. Only archives with name that match the prefix are returned.',
        ),
      ),
    ]),
    EventSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the event source associated with the archive.')),
    ]),
    State: v.intersect([
      ArchiveStateSchema,
      v.pipe(v.any(), v.description('The state of the archive.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  }),
)

export type ListArchivesRequestSchema = v.InferOutput<typeof ListArchivesRequestSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionArn: v.intersect([
        ConnectionArnSchema,
        v.pipe(v.any(), v.description('The ARN of the connection.')),
      ]),
      Name: v.intersect([
        ConnectionNameSchema,
        v.pipe(v.any(), v.description('The name of the connection.')),
      ]),
      ConnectionState: v.intersect([
        ConnectionStateSchema,
        v.pipe(v.any(), v.description('The state of the connection.')),
      ]),
      StateReason: v.intersect([
        ConnectionStateReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason that the connection is in the connection state.'),
        ),
      ]),
      AuthorizationType: v.intersect([
        ConnectionAuthorizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The authorization type specified for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the connection was created.'),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the connection was last modified.'),
        ),
      ]),
      LastAuthorizedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the connection was last authorized.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a connection.'),
)

export type ConnectionSchema = v.InferOutput<typeof ConnectionSchema>

export const ConnectionResponseListSchema = v.array(ConnectionSchema)

export type ConnectionResponseListSchema = v.InferOutput<typeof ConnectionResponseListSchema>

export const ListConnectionsResponseSchema = v.partial(
  v.object({
    Connections: v.intersect([
      ConnectionResponseListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of connections objects that include details about the connections.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent request to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListConnectionsResponseSchema = v.InferOutput<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      ConnectionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name prefix to filter results returned. Only connections with a name that starts with the prefix are returned.',
        ),
      ),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(v.any(), v.description('The state of the connection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of connections to return.')),
    ]),
  }),
)

export type ListConnectionsRequestSchema = v.InferOutput<typeof ListConnectionsRequestSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        EndpointNameSchema,
        v.pipe(v.any(), v.description('The name of the endpoint.')),
      ]),
      Description: v.intersect([
        EndpointDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the endpoint.')),
      ]),
      Arn: v.intersect([
        EndpointArnSchema,
        v.pipe(v.any(), v.description('The ARN of the endpoint.')),
      ]),
      RoutingConfig: v.intersect([
        RoutingConfigSchema,
        v.pipe(v.any(), v.description('The routing configuration of the endpoint.')),
      ]),
      ReplicationConfig: v.intersect([
        ReplicationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether event replication was enabled or disabled for this endpoint. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
          ),
        ),
      ]),
      EventBuses: v.intersect([
        EndpointEventBusListSchema,
        v.pipe(v.any(), v.description('The event buses being used by the endpoint.')),
      ]),
      RoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the role used by event replication for the endpoint.'),
        ),
      ]),
      EndpointId: v.intersect([
        EndpointIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.',
          ),
        ),
      ]),
      EndpointUrl: v.intersect([
        EndpointUrlSchema,
        v.pipe(v.any(), v.description('The URL of the endpoint.')),
      ]),
      State: v.intersect([
        EndpointStateSchema,
        v.pipe(v.any(), v.description('The current state of the endpoint.')),
      ]),
      StateReason: v.intersect([
        EndpointStateReasonSchema,
        v.pipe(v.any(), v.description('The reason the endpoint is in its current state.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the endpoint was created.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the endpoint was modified.')),
      ]),
    }),
  ),
  v.description(
    'A global endpoint used to improve your application\'s availability by making it regional-fault tolerant. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
  ),
)

export type EndpointSchema = v.InferOutput<typeof EndpointSchema>

export const EndpointListSchema = v.array(EndpointSchema)

export type EndpointListSchema = v.InferOutput<typeof EndpointListSchema>

export const ListEndpointsResponseSchema = v.partial(
  v.object({
    Endpoints: v.intersect([
      EndpointListSchema,
      v.pipe(v.any(), v.description('The endpoints returned by the call.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        ),
      ),
    ]),
  }),
)

export type ListEndpointsResponseSchema = v.InferOutput<typeof ListEndpointsResponseSchema>

export const ListEndpointsRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      EndpointNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that will return a subset of the endpoints associated with this account. For example, <code>"NamePrefix": "ABC"</code> will return all endpoints with "ABC" in the name.',
        ),
      ),
    ]),
    HomeRegion: v.intersect([
      HomeRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The primary Region of the endpoints associated with this account. For example <code>"HomeRegion": "us-east-1"</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of results returned by the call.')),
    ]),
  }),
)

export type ListEndpointsRequestSchema = v.InferOutput<typeof ListEndpointsRequestSchema>

export const EventBusSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the event bus.')),
      ]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the event bus.'))]),
      Policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The permissions policy of the event bus, describing which other Amazon Web Services accounts can write events to this event bus.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An event bus receives events from a source, uses rules to evaluate them, applies any configured input transformation, and routes them to the appropriate target(s). Your account's default event bus receives events from Amazon Web Services services. A custom event bus can receive events from your custom applications and services. A partner event bus receives events from an event source created by an SaaS partner. These events come from the partners services or applications.",
  ),
)

export type EventBusSchema = v.InferOutput<typeof EventBusSchema>

export const EventBusListSchema = v.array(EventBusSchema)

export type EventBusListSchema = v.InferOutput<typeof EventBusListSchema>

export const ListEventBusesResponseSchema = v.partial(
  v.object({
    EventBuses: v.intersect([
      EventBusListSchema,
      v.pipe(v.any(), v.description('This list of event buses.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventBusesResponseSchema = v.InferOutput<typeof ListEventBusesResponseSchema>

export const ListEventBusesRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      EventBusNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifying this limits the results to only those event buses with names that start with the specified prefix.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventBusesRequestSchema = v.InferOutput<typeof ListEventBusesRequestSchema>

export const EventSourceSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the event source.')),
      ]),
      CreatedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the partner that created the event source.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the event source was created.')),
      ]),
      ExpirationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the event source.')),
      ]),
      State: v.intersect([
        EventSourceStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  ),
)

export type EventSourceSchema = v.InferOutput<typeof EventSourceSchema>

export const EventSourceListSchema = v.array(EventSourceSchema)

export type EventSourceListSchema = v.InferOutput<typeof EventSourceListSchema>

export const ListEventSourcesResponseSchema = v.partial(
  v.object({
    EventSources: v.intersect([
      EventSourceListSchema,
      v.pipe(v.any(), v.description('The list of event sources.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventSourcesResponseSchema = v.InferOutput<typeof ListEventSourcesResponseSchema>

export const EventSourceNamePrefixSchema = v.pipe(
  v.string(),
  v.regex(/[\/\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EventSourceNamePrefixSchema = v.InferOutput<typeof EventSourceNamePrefixSchema>

export const ListEventSourcesRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      EventSourceNamePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifying this limits the results to only those partner event sources with names that start with the specified prefix.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventSourcesRequestSchema = v.InferOutput<typeof ListEventSourcesRequestSchema>

export const PartnerEventSourceAccountSchema = v.pipe(
  v.partial(
    v.object({
      Account: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID that the partner event source was offered to.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the event source was created.')),
      ]),
      ExpirationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
          ),
        ),
      ]),
      State: v.intersect([
        EventSourceStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The Amazon Web Services account that a partner event source has been offered to.'),
)

export type PartnerEventSourceAccountSchema = v.InferOutput<typeof PartnerEventSourceAccountSchema>

export const PartnerEventSourceAccountListSchema = v.array(PartnerEventSourceAccountSchema)

export type PartnerEventSourceAccountListSchema = v.InferOutput<
  typeof PartnerEventSourceAccountListSchema
>

export const ListPartnerEventSourceAccountsResponseSchema = v.partial(
  v.object({
    PartnerEventSourceAccounts: v.intersect([
      PartnerEventSourceAccountListSchema,
      v.pipe(
        v.any(),
        v.description('The list of partner event sources returned by the operation.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListPartnerEventSourceAccountsResponseSchema = v.InferOutput<
  typeof ListPartnerEventSourceAccountsResponseSchema
>

export const ListPartnerEventSourceAccountsRequestSchema = v.object({
  EventSourceName: v.intersect([
    EventSourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the partner event source to display account information about.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitMax100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListPartnerEventSourceAccountsRequestSchema = v.InferOutput<
  typeof ListPartnerEventSourceAccountsRequestSchema
>

export const PartnerEventSourceSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the partner event source.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the partner event source.')),
      ]),
    }),
  ),
  v.description(
    "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  ),
)

export type PartnerEventSourceSchema = v.InferOutput<typeof PartnerEventSourceSchema>

export const PartnerEventSourceListSchema = v.array(PartnerEventSourceSchema)

export type PartnerEventSourceListSchema = v.InferOutput<typeof PartnerEventSourceListSchema>

export const ListPartnerEventSourcesResponseSchema = v.partial(
  v.object({
    PartnerEventSources: v.intersect([
      PartnerEventSourceListSchema,
      v.pipe(
        v.any(),
        v.description('The list of partner event sources returned by the operation.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListPartnerEventSourcesResponseSchema = v.InferOutput<
  typeof ListPartnerEventSourcesResponseSchema
>

export const PartnerEventSourceNamePrefixSchema = v.pipe(
  v.string(),
  v.regex(/aws\.partner\/[\.\-_A-Za-z0-9]+\/[\/\.\-_A-Za-z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type PartnerEventSourceNamePrefixSchema = v.InferOutput<
  typeof PartnerEventSourceNamePrefixSchema
>

export const ListPartnerEventSourcesRequestSchema = v.object({
  NamePrefix: v.intersect([
    PartnerEventSourceNamePrefixSchema,
    v.pipe(
      v.any(),
      v.description(
        'If you specify this, the results are limited to only those partner event sources that start with the string you specify.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitMax100Schema,
      v.pipe(
        v.any(),
        v.description(
          'pecifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListPartnerEventSourcesRequestSchema = v.InferOutput<
  typeof ListPartnerEventSourcesRequestSchema
>

export const ReplaySchema = v.pipe(
  v.partial(
    v.object({
      ReplayName: v.intersect([
        ReplayNameSchema,
        v.pipe(v.any(), v.description('The name of the replay.')),
      ]),
      EventSourceArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the archive to replay event from.')),
      ]),
      State: v.intersect([
        ReplayStateSchema,
        v.pipe(v.any(), v.description('The current state of the replay.')),
      ]),
      StateReason: v.intersect([
        ReplayStateReasonSchema,
        v.pipe(v.any(), v.description('A description of why the replay is in the current state.')),
      ]),
      EventStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp for the time to start replaying events. This is determined by the time in the event as described in <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html#eventbridge-Type-PutEventsRequestEntry-Time">Time</a>.',
          ),
        ),
      ]),
      EventEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp for the time to start replaying events. Any event with a creation time prior to the <code>EventEndTime</code> specified is replayed.',
          ),
        ),
      ]),
      EventLastReplayedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A time stamp for the time that the last event was replayed.'),
        ),
      ]),
      ReplayStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A time stamp for the time that the replay started.')),
      ]),
      ReplayEndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A time stamp for the time that the replay completed.')),
      ]),
    }),
  ),
  v.description('A <code>Replay</code> object that contains details about a replay.'),
)

export type ReplaySchema = v.InferOutput<typeof ReplaySchema>

export const ReplayListSchema = v.array(ReplaySchema)

export type ReplayListSchema = v.InferOutput<typeof ReplayListSchema>

export const ListReplaysResponseSchema = v.partial(
  v.object({
    Replays: v.intersect([
      ReplayListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Replay</code> objects that contain information about the replay.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
  }),
)

export type ListReplaysResponseSchema = v.InferOutput<typeof ListReplaysResponseSchema>

export const ListReplaysRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      ReplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name prefix to filter the replays returned. Only replays with name that match the prefix are returned.',
        ),
      ),
    ]),
    State: v.intersect([
      ReplayStateSchema,
      v.pipe(v.any(), v.description('The state of the replay.')),
    ]),
    EventSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the archive from which the events are replayed.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of replays to retrieve.')),
    ]),
  }),
)

export type ListReplaysRequestSchema = v.InferOutput<typeof ListReplaysRequestSchema>

export const RuleNameListSchema = v.array(RuleNameSchema)

export type RuleNameListSchema = v.InferOutput<typeof RuleNameListSchema>

export const ListRuleNamesByTargetResponseSchema = v.partial(
  v.object({
    RuleNames: v.intersect([
      RuleNameListSchema,
      v.pipe(v.any(), v.description('The names of the rules that can invoke the given target.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        ),
      ),
    ]),
  }),
)

export type ListRuleNamesByTargetResponseSchema = v.InferOutput<
  typeof ListRuleNamesByTargetResponseSchema
>

export const TargetArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type TargetArnSchema = v.InferOutput<typeof TargetArnSchema>

export const ListRuleNamesByTargetRequestSchema = v.object({
  TargetArn: v.intersect([
    TargetArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target resource.')),
  ]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus to list rules for. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
})

export type ListRuleNamesByTargetRequestSchema = v.InferOutput<
  typeof ListRuleNamesByTargetRequestSchema
>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
      Arn: v.intersect([
        RuleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
      ]),
      EventPattern: v.intersect([
        EventPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event pattern of the rule. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
          ),
        ),
      ]),
      State: v.intersect([
        RuleStateSchema,
        v.pipe(v.any(), v.description('The state of the rule.')),
      ]),
      Description: v.intersect([
        RuleDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the rule.')),
      ]),
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html">Creating an Amazon EventBridge rule that runs on a schedule</a>.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the role that is used for target invocation.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
          ),
        ),
      ]),
      ManagedBy: v.intersect([
        ManagedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'If the rule was created on behalf of your account by an Amazon Web Services service, this field displays the principal name of the service that created the rule.',
          ),
        ),
      ]),
      EventBusName: v.intersect([
        EventBusNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a rule in Amazon EventBridge.'),
)

export type RuleSchema = v.InferOutput<typeof RuleSchema>

export const RuleResponseListSchema = v.array(RuleSchema)

export type RuleResponseListSchema = v.InferOutput<typeof RuleResponseListSchema>

export const ListRulesResponseSchema = v.partial(
  v.object({
    Rules: v.intersect([
      RuleResponseListSchema,
      v.pipe(v.any(), v.description('The rules that match the specified criteria.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        ),
      ),
    ]),
  }),
)

export type ListRulesResponseSchema = v.InferOutput<typeof ListRulesResponseSchema>

export const ListRulesRequestSchema = v.partial(
  v.object({
    NamePrefix: v.intersect([
      RuleNameSchema,
      v.pipe(v.any(), v.description('The prefix matching the rule name.')),
    ]),
    EventBusName: v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus to list the rules for. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
    Limit: v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  }),
)

export type ListRulesRequestSchema = v.InferOutput<typeof ListRulesRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The list of tag keys and values associated with the resource you specified'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the EventBridge resource for which you want to view tags.'),
    ),
  ]),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const TargetIdSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type TargetIdSchema = v.InferOutput<typeof TargetIdSchema>

export const TargetInputSchema = v.pipe(v.string(), v.maxCodePoints(8192))

export type TargetInputSchema = v.InferOutput<typeof TargetInputSchema>

export const TargetInputPathSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TargetInputPathSchema = v.InferOutput<typeof TargetInputPathSchema>

export const TransformerPathsSchema = v.record(v.string(), TargetInputPathSchema)

export type TransformerPathsSchema = v.InferOutput<typeof TransformerPathsSchema>

export const TransformerInputSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192))

export type TransformerInputSchema = v.InferOutput<typeof TransformerInputSchema>

export const InputTransformerSchema = v.pipe(
  v.object({
    InputPathsMap: v.optional(
      v.intersect([
        TransformerPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Map of JSON paths to be extracted from the event. You can then insert these in the template in <code>InputTemplate</code> to produce the output you want to be sent to the target.</p> <p> <code>InputPathsMap</code> is an array key-value pairs, where each value is a valid JSON path. You can have as many as 100 key-value pairs. You must use JSON dot notation, not bracket notation.</p> <p>The keys cannot start with "Amazon Web Services." </p>',
          ),
        ),
      ]),
    ),
    InputTemplate: v.intersect([
      TransformerInputSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Input template where you specify placeholders that will be filled with the values of the keys from <code>InputPathsMap</code> to customize the data sent to the target. Enclose each <code>InputPathsMaps</code> value in brackets: &lt;<i>value</i>&gt; </p> <p>If <code>InputTemplate</code> is a JSON object (surrounded by curly braces), the following restrictions apply:</p> <ul> <li> <p>The placeholder cannot be used as an object key.</p> </li> </ul> <p>The following example shows the syntax for using <code>InputPathsMap</code> and <code>InputTemplate</code>.</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state &lt;status&gt;"</code> </p> <p> <code>}</code> </p> <p>To have the <code>InputTemplate</code> include quote marks within a JSON string, escape each quote marks with a slash, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""</code> </p> <p> <code>}</code> </p> <p>The <code>InputTemplate</code> can also be valid JSON with varibles in quotes or out, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": \'{"myInstance": &lt;instance&gt;,"myStatus": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""}\'</code> </p> <p> <code>}</code> </p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains the parameters needed for you to provide custom input to a target based on one or more pieces of data extracted from the event.',
  ),
)

export type InputTransformerSchema = v.InferOutput<typeof InputTransformerSchema>

export const TargetPartitionKeyPathSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TargetPartitionKeyPathSchema = v.InferOutput<typeof TargetPartitionKeyPathSchema>

export const KinesisParametersSchema = v.pipe(
  v.object({
    PartitionKeyPath: v.intersect([
      TargetPartitionKeyPathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON path to be extracted from the event and used as the partition key. For more information, see <a href="https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html#partition-key">Amazon Kinesis Streams Key Concepts</a> in the <i>Amazon Kinesis Streams Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'This object enables you to specify a JSON path to extract from the event and use as the partition key for the Amazon Kinesis data stream, so that you can control the shard to which the event goes. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
  ),
)

export type KinesisParametersSchema = v.InferOutput<typeof KinesisParametersSchema>

export const RunCommandTargetKeySchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RunCommandTargetKeySchema = v.InferOutput<typeof RunCommandTargetKeySchema>

export const RunCommandTargetValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type RunCommandTargetValueSchema = v.InferOutput<typeof RunCommandTargetValueSchema>

export const RunCommandTargetValuesSchema = v.pipe(
  v.array(RunCommandTargetValueSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type RunCommandTargetValuesSchema = v.InferOutput<typeof RunCommandTargetValuesSchema>

export const RunCommandTargetSchema = v.pipe(
  v.object({
    Key: v.intersect([
      RunCommandTargetKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Can be either <code>tag:</code> <i>tag-key</i> or <code>InstanceIds</code>.',
        ),
      ),
    ]),
    Values: v.intersect([
      RunCommandTargetValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>Key</code> is <code>tag:</code> <i>tag-key</i>, <code>Values</code> is a list of tag values. If <code>Key</code> is <code>InstanceIds</code>, <code>Values</code> is a list of Amazon EC2 instance IDs.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about the EC2 instances that are to be sent the command, specified as key-value pairs. Each <code>RunCommandTarget</code> block can include only one key, but this key may specify multiple values.',
  ),
)

export type RunCommandTargetSchema = v.InferOutput<typeof RunCommandTargetSchema>

export const RunCommandTargetsSchema = v.pipe(
  v.array(RunCommandTargetSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type RunCommandTargetsSchema = v.InferOutput<typeof RunCommandTargetsSchema>

export const RunCommandParametersSchema = v.pipe(
  v.object({
    RunCommandTargets: v.intersect([
      RunCommandTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Currently, we support including only one RunCommandTarget block, which specifies either an array of InstanceIds or a tag.',
        ),
      ),
    ]),
  }),
  v.description(
    'This parameter contains the criteria (either InstanceIds or a tag) used to specify which EC2 instances are to be sent the command. ',
  ),
)

export type RunCommandParametersSchema = v.InferOutput<typeof RunCommandParametersSchema>

export const LimitMin1Schema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LimitMin1Schema = v.InferOutput<typeof LimitMin1Schema>

export const LaunchTypeSchema = v.picklist(['EC2', 'FARGATE', 'EXTERNAL'])

export type LaunchTypeSchema = v.InferOutput<typeof LaunchTypeSchema>

export const StringListSchema = v.array(StringSchema)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const AssignPublicIpSchema = v.picklist(['ENABLED', 'DISABLED'])

export type AssignPublicIpSchema = v.InferOutput<typeof AssignPublicIpSchema>

export const AwsVpcConfigurationSchema = v.pipe(
  v.object({
    Subnets: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the subnets associated with the task. These subnets must all be in the same VPC. You can specify as many as 16 subnets.',
        ),
      ),
    ]),
    SecurityGroups: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the security groups associated with the task. These security groups must all be in the same VPC. You can specify as many as five security groups. If you do not specify a security group, the default security group for the VPC is used.',
          ),
        ),
      ]),
    ),
    AssignPublicIp: v.optional(
      v.intersect([
        AssignPublicIpSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the task's elastic network interface receives a public IP address. You can specify <code>ENABLED</code> only when <code>LaunchType</code> in <code>EcsParameters</code> is set to <code>FARGATE</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
  ),
)

export type AwsVpcConfigurationSchema = v.InferOutput<typeof AwsVpcConfigurationSchema>

export const NetworkConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      awsvpcConfiguration: v.intersect([
        AwsVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this structure to specify the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
          ),
        ),
      ]),
    }),
  ),
  v.description('This structure specifies the network configuration for an ECS task.'),
)

export type NetworkConfigurationSchema = v.InferOutput<typeof NetworkConfigurationSchema>

export const CapacityProviderSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type CapacityProviderSchema = v.InferOutput<typeof CapacityProviderSchema>

export const CapacityProviderStrategyItemWeightSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000),
)

export type CapacityProviderStrategyItemWeightSchema = v.InferOutput<
  typeof CapacityProviderStrategyItemWeightSchema
>

export const CapacityProviderStrategyItemBaseSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100000),
)

export type CapacityProviderStrategyItemBaseSchema = v.InferOutput<
  typeof CapacityProviderStrategyItemBaseSchema
>

export const CapacityProviderStrategyItemSchema = v.pipe(
  v.object({
    capacityProvider: v.intersect([
      CapacityProviderSchema,
      v.pipe(v.any(), v.description('The short name of the capacity provider.')),
    ]),
    weight: v.optional(
      v.intersect([
        CapacityProviderStrategyItemWeightSchema,
        v.pipe(
          v.any(),
          v.description(
            'The weight value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The weight value is taken into consideration after the base value, if defined, is satisfied.',
          ),
        ),
      ]),
    ),
    base: v.optional(
      v.intersect([
        CapacityProviderStrategyItemBaseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a base defined. If no value is specified, the default value of 0 is used. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The details of a capacity provider strategy. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html">CapacityProviderStrategyItem</a> in the Amazon ECS API Reference.',
  ),
)

export type CapacityProviderStrategyItemSchema = v.InferOutput<
  typeof CapacityProviderStrategyItemSchema
>

export const CapacityProviderStrategySchema = v.pipe(
  v.array(CapacityProviderStrategyItemSchema),
  v.maxLength(6),
)

export type CapacityProviderStrategySchema = v.InferOutput<typeof CapacityProviderStrategySchema>

export const PlacementConstraintTypeSchema = v.picklist(['distinctInstance', 'memberOf'])

export type PlacementConstraintTypeSchema = v.InferOutput<typeof PlacementConstraintTypeSchema>

export const PlacementConstraintExpressionSchema = v.pipe(v.string(), v.maxCodePoints(2000))

export type PlacementConstraintExpressionSchema = v.InferOutput<
  typeof PlacementConstraintExpressionSchema
>

export const PlacementConstraintSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        PlacementConstraintTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of constraint. Use distinctInstance to ensure that each task in a particular group is running on a different container instance. Use memberOf to restrict the selection to a group of valid candidates. ',
          ),
        ),
      ]),
      expression: v.intersect([
        PlacementConstraintExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is <code>distinctInstance</code>. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the Amazon Elastic Container Service Developer Guide. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing a constraint on task placement. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task Placement Constraints</a> in the Amazon Elastic Container Service Developer Guide.',
  ),
)

export type PlacementConstraintSchema = v.InferOutput<typeof PlacementConstraintSchema>

export const PlacementConstraintsSchema = v.pipe(
  v.array(PlacementConstraintSchema),
  v.maxLength(10),
)

export type PlacementConstraintsSchema = v.InferOutput<typeof PlacementConstraintsSchema>

export const PlacementStrategyTypeSchema = v.picklist(['random', 'spread', 'binpack'])

export type PlacementStrategyTypeSchema = v.InferOutput<typeof PlacementStrategyTypeSchema>

export const PlacementStrategyFieldSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type PlacementStrategyFieldSchema = v.InferOutput<typeof PlacementStrategyFieldSchema>

export const PlacementStrategySchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        PlacementStrategyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of placement strategy. The random placement strategy randomly places tasks on available candidates. The spread placement strategy spreads placement across available candidates evenly based on the field parameter. The binpack strategy places tasks on available candidates that have the least available amount of the resource that is specified with the field parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory (but still enough to run the task). ',
          ),
        ),
      ]),
      field: v.intersect([
        PlacementStrategyFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            'The field to apply the placement strategy against. For the spread placement strategy, valid values are instanceId (or host, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as attribute:ecs.availability-zone. For the binpack placement strategy, valid values are cpu and memory. For the random placement strategy, this field is not used. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The task placement strategy for a task or service. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task Placement Strategies</a> in the Amazon Elastic Container Service Service Developer Guide.',
  ),
)

export type PlacementStrategySchema = v.InferOutput<typeof PlacementStrategySchema>

export const PlacementStrategiesSchema = v.pipe(v.array(PlacementStrategySchema), v.maxLength(5))

export type PlacementStrategiesSchema = v.InferOutput<typeof PlacementStrategiesSchema>

export const PropagateTagsSchema = v.literal('TASK_DEFINITION')

export type PropagateTagsSchema = v.InferOutput<typeof PropagateTagsSchema>

export const ReferenceIdSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type ReferenceIdSchema = v.InferOutput<typeof ReferenceIdSchema>

export const EcsParametersSchema = v.pipe(
  v.object({
    TaskDefinitionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the task definition to use if the event target is an Amazon ECS task. ',
        ),
      ),
    ]),
    TaskCount: v.optional(
      v.intersect([
        LimitMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of tasks to create based on <code>TaskDefinition</code>. The default is 1.',
          ),
        ),
      ]),
    ),
    LaunchType: v.optional(
      v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the launch type on which your task is running. The launch type that you specify here must match one of the launch type (compatibilities) of the target task. The <code>FARGATE</code> value is supported only in the Regions where Fargate with Amazon ECS is supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS-Fargate.html">Fargate on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    NetworkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this structure if the Amazon ECS task uses the <code>awsvpc</code> network mode. This structure specifies the VPC subnets and security groups associated with the task, and whether a public IP address is to be used. This structure is required if <code>LaunchType</code> is <code>FARGATE</code> because the <code>awsvpc</code> mode is required for Fargate tasks.</p> <p>If you specify <code>NetworkConfiguration</code> when the target ECS task does not use the <code>awsvpc</code> network mode, the task fails.</p>',
          ),
        ),
      ]),
    ),
    PlatformVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as <code>1.1.0</code>.</p> <p>This structure is used only if <code>LaunchType</code> is <code>FARGATE</code>. For more information about valid platform versions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Group: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an ECS task group for the task. The maximum length is 255 characters.',
          ),
        ),
      ]),
    ),
    CapacityProviderStrategy: v.optional(
      v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or launchType is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used. </p>',
          ),
        ),
      ]),
    ),
    EnableECSManagedTags: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to enable Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the Amazon Elastic Container Service Developer Guide. ',
          ),
        ),
      ]),
    ),
    EnableExecuteCommand: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.',
          ),
        ),
      ]),
    ),
    PlacementConstraints: v.optional(
      v.intersect([
        PlacementConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of placement constraint objects to use for the task. You can specify up to 10 constraints per task (including constraints in the task definition and those specified at runtime).',
          ),
        ),
      ]),
    ),
    PlacementStrategy: v.optional(
      v.intersect([
        PlacementStrategiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The placement strategy objects to use for the task. You can specify a maximum of five strategy rules per task. ',
          ),
        ),
      ]),
    ),
    PropagateTags: v.optional(
      v.intersect([
        PropagateTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags are not propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the TagResource API action. ',
          ),
        ),
      ]),
    ),
    ReferenceId: v.optional(
      v.intersect([
        ReferenceIdSchema,
        v.pipe(v.any(), v.description('The reference ID to use for the task.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html#ECS-RunTask-request-tags">RunTask</a> in the Amazon ECS API Reference.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The custom parameters to be used when the target is an Amazon ECS task.'),
)

export type EcsParametersSchema = v.InferOutput<typeof EcsParametersSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const BatchArrayPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Size: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the array, if this is an array batch job. Valid values are integers between 2 and 10,000.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
  ),
)

export type BatchArrayPropertiesSchema = v.InferOutput<typeof BatchArrayPropertiesSchema>

export const BatchRetryStrategySchema = v.pipe(
  v.partial(
    v.object({
      Attempts: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of times to attempt to retry, if the job fails. Valid values are 1–10.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The retry strategy to use for failed jobs, if the target is an Batch job. If you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
  ),
)

export type BatchRetryStrategySchema = v.InferOutput<typeof BatchRetryStrategySchema>

export const BatchParametersSchema = v.pipe(
  v.object({
    JobDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN or name of the job definition to use if the event target is an Batch job. This job definition must already exist.',
        ),
      ),
    ]),
    JobName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name to use for this execution of the job, if the target is an Batch job.',
        ),
      ),
    ]),
    ArrayProperties: v.optional(
      v.intersect([
        BatchArrayPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
          ),
        ),
      ]),
    ),
    RetryStrategy: v.optional(
      v.intersect([
        BatchRetryStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The retry strategy to use for failed jobs, if the target is an Batch job. The retry strategy is the number of times to retry the failed job execution. Valid values are 1–10. When you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The custom parameters to be used when the target is an Batch job.'),
)

export type BatchParametersSchema = v.InferOutput<typeof BatchParametersSchema>

export const MessageGroupIdSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type MessageGroupIdSchema = v.InferOutput<typeof MessageGroupIdSchema>

export const SqsParametersSchema = v.pipe(
  v.partial(
    v.object({
      MessageGroupId: v.intersect([
        MessageGroupIdSchema,
        v.pipe(v.any(), v.description('The FIFO message group ID to use as the target.')),
      ]),
    }),
  ),
  v.description(
    'This structure includes the custom parameter to be used when the target is an SQS FIFO queue.',
  ),
)

export type SqsParametersSchema = v.InferOutput<typeof SqsParametersSchema>

export const PathParameterSchema = v.pipe(v.string(), v.regex(/^(?!\s*$).+/))

export type PathParameterSchema = v.InferOutput<typeof PathParameterSchema>

export const PathParameterListSchema = v.array(PathParameterSchema)

export type PathParameterListSchema = v.InferOutput<typeof PathParameterListSchema>

export const HeaderParametersMapSchema = v.record(v.string(), HeaderValueSchema)

export type HeaderParametersMapSchema = v.InferOutput<typeof HeaderParametersMapSchema>

export const QueryStringParametersMapSchema = v.record(v.string(), QueryStringValueSchema)

export type QueryStringParametersMapSchema = v.InferOutput<typeof QueryStringParametersMapSchema>

export const HttpParametersSchema = v.pipe(
  v.partial(
    v.object({
      PathParameterValues: v.intersect([
        PathParameterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path parameter values to be used to populate API Gateway API or EventBridge ApiDestination path wildcards ("*").',
          ),
        ),
      ]),
      HeaderParameters: v.intersect([
        HeaderParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The headers that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
          ),
        ),
      ]),
      QueryStringParameters: v.intersect([
        QueryStringParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The query string keys/values that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'These are custom parameter to be used when the target is an API Gateway APIs or EventBridge ApiDestinations. In the latter case, these are merged with any InvocationParameters specified on the Connection, with any values from the Connection taking precedence.',
  ),
)

export type HttpParametersSchema = v.InferOutput<typeof HttpParametersSchema>

export const RedshiftSecretManagerArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^arn:aws([a-z]|\-)*:secretsmanager:[a-z0-9-.]+:.*)|(\$(\.[\w_-]+(\[(\d+|\*)\])*)*)/),
    v.minCodePoints(1),
    v.maxCodePoints(1600),
  ),
  v.description('Optional SecretManager ARN which stores the database credentials'),
)

export type RedshiftSecretManagerArnSchema = v.InferOutput<typeof RedshiftSecretManagerArnSchema>

export const DatabaseSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('Redshift Database'),
)

export type DatabaseSchema = v.InferOutput<typeof DatabaseSchema>

export const DbUserSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('Database user name'),
)

export type DbUserSchema = v.InferOutput<typeof DbUserSchema>

export const SqlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.description('A single Redshift SQL'),
)

export type SqlSchema = v.InferOutput<typeof SqlSchema>

export const StatementNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.description(
    'A name for Redshift DataAPI statement which can be used as filter of ListStatement.',
  ),
)

export type StatementNameSchema = v.InferOutput<typeof StatementNameSchema>

export const SqlsSchema = v.pipe(
  v.pipe(v.array(SqlSchema), v.minLength(0), v.maxLength(40)),
  v.description('A list of SQLs.'),
)

export type SqlsSchema = v.InferOutput<typeof SqlsSchema>

export const RedshiftDataParametersSchema = v.pipe(
  v.object({
    SecretManagerArn: v.optional(
      v.intersect([
        RedshiftSecretManagerArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or ARN of the secret that enables access to the database. Required when authenticating using Amazon Web Services Secrets Manager.',
          ),
        ),
      ]),
    ),
    Database: v.intersect([
      DatabaseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database. Required when authenticating using temporary credentials.',
        ),
      ),
    ]),
    DbUser: v.optional(
      v.intersect([
        DbUserSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The database user name. Required when authenticating using temporary credentials.</p> <p>Do not provide this parameter when connecting to a Redshift Serverless workgroup.</p>',
          ),
        ),
      ]),
    ),
    Sql: v.optional(
      v.intersect([SqlSchema, v.pipe(v.any(), v.description('The SQL statement text to run.'))]),
    ),
    StatementName: v.optional(
      v.intersect([
        StatementNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the SQL statement. You can name the SQL statement when you create it to identify the query.',
          ),
        ),
      ]),
    ),
    WithEvent: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to send an event back to EventBridge after the SQL statement runs.',
          ),
        ),
      ]),
    ),
    Sqls: v.optional(SqlsSchema),
  }),
  v.description(
    'These are custom parameters to be used when the target is a Amazon Redshift cluster or Redshift Serverless workgroup to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.',
  ),
)

export type RedshiftDataParametersSchema = v.InferOutput<typeof RedshiftDataParametersSchema>

export const SageMakerPipelineParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SageMakerPipelineParameterNameSchema = v.InferOutput<
  typeof SageMakerPipelineParameterNameSchema
>

export const SageMakerPipelineParameterValueSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type SageMakerPipelineParameterValueSchema = v.InferOutput<
  typeof SageMakerPipelineParameterValueSchema
>

export const SageMakerPipelineParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      SageMakerPipelineParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of parameter to start execution of a SageMaker Model Building Pipeline.',
        ),
      ),
    ]),
    Value: v.intersect([
      SageMakerPipelineParameterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'Value of parameter to start execution of a SageMaker Model Building Pipeline.',
        ),
      ),
    ]),
  }),
  v.description(
    'Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.',
  ),
)

export type SageMakerPipelineParameterSchema = v.InferOutput<
  typeof SageMakerPipelineParameterSchema
>

export const SageMakerPipelineParameterListSchema = v.pipe(
  v.array(SageMakerPipelineParameterSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type SageMakerPipelineParameterListSchema = v.InferOutput<
  typeof SageMakerPipelineParameterListSchema
>

export const SageMakerPipelineParametersSchema = v.pipe(
  v.partial(
    v.object({
      PipelineParameterList: v.intersect([
        SageMakerPipelineParameterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of Parameter names and values for SageMaker Model Building Pipeline execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on EventBridge events.',
  ),
)

export type SageMakerPipelineParametersSchema = v.InferOutput<
  typeof SageMakerPipelineParametersSchema
>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the SQS queue specified as the target for the dead-letter queue.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <code>DeadLetterConfig</code> object that contains information about a dead-letter queue configuration.',
  ),
)

export type DeadLetterConfigSchema = v.InferOutput<typeof DeadLetterConfigSchema>

export const MaximumRetryAttemptsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(185),
)

export type MaximumRetryAttemptsSchema = v.InferOutput<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(86400),
)

export type MaximumEventAgeInSecondsSchema = v.InferOutput<typeof MaximumEventAgeInSecondsSchema>

export const RetryPolicySchema = v.pipe(
  v.partial(
    v.object({
      MaximumRetryAttempts: v.intersect([
        MaximumRetryAttemptsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of retry attempts to make before the request fails. Retry attempts continue until either the maximum number of attempts is made or until the duration of the <code>MaximumEventAgeInSeconds</code> is met.',
          ),
        ),
      ]),
      MaximumEventAgeInSeconds: v.intersect([
        MaximumEventAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time, in seconds, to continue to make retry attempts.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <code>RetryPolicy</code> object that includes information about the retry policy settings.',
  ),
)

export type RetryPolicySchema = v.InferOutput<typeof RetryPolicySchema>

export const TargetSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the target within the specified rule. Use this ID to reference the target when updating the rule. We recommend using a memorable and unique string.',
        ),
      ),
    ]),
    Arn: v.intersect([
      TargetArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target.')),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role to be used for this target when the rule is triggered. If one rule triggers multiple targets, you can use a different IAM role for each target.',
          ),
        ),
      ]),
    ),
    Input: v.optional(
      v.intersect([
        TargetInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Valid JSON text passed to the target. In this case, nothing from the event itself is passed to the target. For more information, see <a href="http://www.rfc-editor.org/rfc/rfc7159.txt">The JavaScript Object Notation (JSON) Data Interchange Format</a>.',
          ),
        ),
      ]),
    ),
    InputPath: v.optional(
      v.intersect([
        TargetInputPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the JSONPath that is used for extracting part of the matched event when passing it to the target. You may use JSON dot notation or bracket notation. For more information about JSON paths, see <a href="http://goessner.net/articles/JsonPath/">JSONPath</a>.',
          ),
        ),
      ]),
    ),
    InputTransformer: v.optional(
      v.intersect([
        InputTransformerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to enable you to provide custom input to a target based on certain event data. You can extract one or more key-value pairs from the event and then use that data to send customized input to the target.',
          ),
        ),
      ]),
    ),
    KinesisParameters: v.optional(
      v.intersect([
        KinesisParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom parameter you can use to control the shard assignment, when the target is a Kinesis data stream. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
          ),
        ),
      ]),
    ),
    RunCommandParameters: v.optional(
      v.intersect([
        RunCommandParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters used when you are using the rule to invoke Amazon EC2 Run Command.',
          ),
        ),
      ]),
    ),
    EcsParameters: v.optional(
      v.intersect([
        EcsParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the Amazon ECS task definition and task count to be used, if the event target is an Amazon ECS task. For more information about Amazon ECS tasks, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Task Definitions </a> in the <i>Amazon EC2 Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    BatchParameters: v.optional(
      v.intersect([
        BatchParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the event target is an Batch job, this contains the job definition, job name, and other parameters. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/jobs.html">Jobs</a> in the <i>Batch User Guide</i>.',
          ),
        ),
      ]),
    ),
    SqsParameters: v.optional(
      v.intersect([
        SqsParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the message group ID to use when the target is a FIFO queue.</p> <p>If you specify an SQS FIFO queue as a target, the queue must have content-based deduplication enabled.</p>',
          ),
        ),
      ]),
    ),
    HttpParameters: v.optional(
      v.intersect([
        HttpParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Contains the HTTP parameters to use when the target is a API Gateway endpoint or EventBridge ApiDestination.</p> <p>If you specify an API Gateway API or EventBridge ApiDestination as a target, you can use this parameter to specify headers, path parameters, and query string keys/values as part of your target invoking request. If you're using ApiDestinations, the corresponding Connection can also have these values configured. In case of any conflicting keys, values from the Connection take precedence.</p>",
          ),
        ),
      ]),
    ),
    RedshiftDataParameters: v.optional(
      v.intersect([
        RedshiftDataParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the Amazon Redshift Data API parameters to use when the target is a Amazon Redshift cluster.</p> <p>If you specify a Amazon Redshift Cluster as a Target, you can use this to specify parameters to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.</p>',
          ),
        ),
      ]),
    ),
    SageMakerPipelineParameters: v.optional(
      v.intersect([
        SageMakerPipelineParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the SageMaker Model Building Pipeline parameters to start execution of a SageMaker Model Building Pipeline.</p> <p>If you specify a SageMaker Model Building Pipeline as a target, you can use this to specify parameters to start a pipeline execution based on EventBridge events.</p>',
          ),
        ),
      ]),
    ),
    DeadLetterConfig: v.optional(
      v.intersect([
        DeadLetterConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>DeadLetterConfig</code> that defines the target queue to send dead-letter queue events to.',
          ),
        ),
      ]),
    ),
    RetryPolicy: v.optional(
      v.intersect([
        RetryPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>RetryPolicy</code> object that contains the retry policy configuration to use for the dead-letter queue.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Targets are the resources to be invoked when a rule is triggered. For a complete list of services and resources that can be set as a target, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html">PutTargets</a>.</p> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p>',
  ),
)

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const TargetListSchema = v.pipe(v.array(TargetSchema), v.minLength(1), v.maxLength(100))

export type TargetListSchema = v.InferOutput<typeof TargetListSchema>

export const ListTargetsByRuleResponseSchema = v.partial(
  v.object({
    Targets: v.intersect([
      TargetListSchema,
      v.pipe(v.any(), v.description('The targets assigned to the rule.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        ),
      ),
    ]),
  }),
)

export type ListTargetsByRuleResponseSchema = v.InferOutput<typeof ListTargetsByRuleResponseSchema>

export const ListTargetsByRuleRequestSchema = v.object({
  Rule: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned by a previous call to retrieve the next set of results.'),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitMax100Schema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
})

export type ListTargetsByRuleRequestSchema = v.InferOutput<typeof ListTargetsByRuleRequestSchema>

export const EventIdSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type EventIdSchema = v.InferOutput<typeof EventIdSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const PutEventsResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      EventId: v.intersect([EventIdSchema, v.pipe(v.any(), v.description('The ID of the event.'))]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code that indicates why the event submission failed.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The error message that explains why the event submission failed.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents an event that failed to be submitted. For information about the errors that are common to all actions, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/CommonErrors.html">Common Errors</a>.',
  ),
)

export type PutEventsResultEntrySchema = v.InferOutput<typeof PutEventsResultEntrySchema>

export const PutEventsResultEntryListSchema = v.array(PutEventsResultEntrySchema)

export type PutEventsResultEntryListSchema = v.InferOutput<typeof PutEventsResultEntryListSchema>

export const PutEventsResponseSchema = v.partial(
  v.object({
    FailedEntryCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of failed entries.')),
    ]),
    Entries: v.intersect([
      PutEventsResultEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The successfully and unsuccessfully ingested events results. If the ingestion was successful, the entry has the event ID in it. Otherwise, you can use the error code and error message to identify the problem with the entry.</p> <p>For each record, the index of the response element is the same as the index in the request array.</p>',
        ),
      ),
    ]),
  }),
)

export type PutEventsResponseSchema = v.InferOutput<typeof PutEventsResponseSchema>

export const EventTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EventTimeSchema = v.InferOutput<typeof EventTimeSchema>

export const EventResourceSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type EventResourceSchema = v.InferOutput<typeof EventResourceSchema>

export const EventResourceListSchema = v.array(EventResourceSchema)

export type EventResourceListSchema = v.InferOutput<typeof EventResourceListSchema>

export const NonPartnerEventBusNameOrArnSchema = v.pipe(
  v.string(),
  v.regex(/(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type NonPartnerEventBusNameOrArnSchema = v.InferOutput<
  typeof NonPartnerEventBusNameOrArnSchema
>

export const TraceHeaderSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type TraceHeaderSchema = v.InferOutput<typeof TraceHeaderSchema>

export const PutEventsRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      Time: v.intersect([
        EventTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time stamp of the event, per <a href="https://www.rfc-editor.org/rfc/rfc3339.txt">RFC3339</a>. If no time stamp is provided, the time stamp of the <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html">PutEvents</a> call is used.',
          ),
        ),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source of the event.')),
      ]),
      Resources: v.intersect([
        EventResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
          ),
        ),
      ]),
      DetailType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
          ),
        ),
      ]),
      Detail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid JSON object. There is no other schema imposed. The JSON object may contain fields and nested subobjects.',
          ),
        ),
      ]),
      EventBusName: v.intersect([
        NonPartnerEventBusNameOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or ARN of the event bus to receive the event. Only the rules that are associated with this event bus are used to match the event. If you omit this, the default event bus is used.</p> <note> <p>If you're using a global endpoint with a custom bus, you must enter the name, not the ARN, of the event bus in either the primary or secondary Region here and the corresponding event bus in the other Region will be determined based on the endpoint referenced by the <code>EndpointId</code>.</p> </note>",
          ),
        ),
      ]),
      TraceHeader: v.intersect([
        TraceHeaderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An X-Ray trace header, which is an http header (X-Amzn-Trace-Id) that contains the trace-id associated with the event.</p> <p>To learn more about X-Ray trace headers, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader">Tracing header</a> in the X-Ray Developer Guide.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an event to be submitted.'),
)

export type PutEventsRequestEntrySchema = v.InferOutput<typeof PutEventsRequestEntrySchema>

export const PutEventsRequestEntryListSchema = v.pipe(
  v.array(PutEventsRequestEntrySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type PutEventsRequestEntryListSchema = v.InferOutput<typeof PutEventsRequestEntryListSchema>

export const PutEventsRequestSchema = v.object({
  Entries: v.intersect([
    PutEventsRequestEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The entry that defines an event in your system. You can specify several parameters for the entry such as the source and type of the event, resources associated with the event, and so on.',
      ),
    ),
  ]),
  EndpointId: v.optional(
    v.intersect([
      EndpointIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.</p> <important> <p>When using Java, you must include <code>auth-crt</code> on the class path.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type PutEventsRequestSchema = v.InferOutput<typeof PutEventsRequestSchema>

export const PutPartnerEventsResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      EventId: v.intersect([EventIdSchema, v.pipe(v.any(), v.description('The ID of the event.'))]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code that indicates why the event submission failed.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The error message that explains why the event submission failed.'),
        ),
      ]),
    }),
  ),
  v.description('Represents an event that a partner tried to generate, but failed.'),
)

export type PutPartnerEventsResultEntrySchema = v.InferOutput<
  typeof PutPartnerEventsResultEntrySchema
>

export const PutPartnerEventsResultEntryListSchema = v.array(PutPartnerEventsResultEntrySchema)

export type PutPartnerEventsResultEntryListSchema = v.InferOutput<
  typeof PutPartnerEventsResultEntryListSchema
>

export const PutPartnerEventsResponseSchema = v.partial(
  v.object({
    FailedEntryCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of events from this operation that could not be written to the partner event bus.',
        ),
      ),
    ]),
    Entries: v.intersect([
      PutPartnerEventsResultEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of events from this operation that were successfully written to the partner event bus.',
        ),
      ),
    ]),
  }),
)

export type PutPartnerEventsResponseSchema = v.InferOutput<typeof PutPartnerEventsResponseSchema>

export const PutPartnerEventsRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      Time: v.intersect([
        EventTimeSchema,
        v.pipe(v.any(), v.description('The date and time of the event.')),
      ]),
      Source: v.intersect([
        EventSourceNameSchema,
        v.pipe(v.any(), v.description('The event source that is generating the entry.')),
      ]),
      Resources: v.intersect([
        EventResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
          ),
        ),
      ]),
      DetailType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
          ),
        ),
      ]),
      Detail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid JSON string. There is no other schema imposed. The JSON string may contain fields and nested subobjects.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details about an event generated by an SaaS partner.'),
)

export type PutPartnerEventsRequestEntrySchema = v.InferOutput<
  typeof PutPartnerEventsRequestEntrySchema
>

export const PutPartnerEventsRequestEntryListSchema = v.pipe(
  v.array(PutPartnerEventsRequestEntrySchema),
  v.minLength(1),
  v.maxLength(20),
)

export type PutPartnerEventsRequestEntryListSchema = v.InferOutput<
  typeof PutPartnerEventsRequestEntryListSchema
>

export const PutPartnerEventsRequestSchema = v.object({
  Entries: v.intersect([
    PutPartnerEventsRequestEntryListSchema,
    v.pipe(v.any(), v.description('The list of events to write to the event bus.')),
  ]),
})

export type PutPartnerEventsRequestSchema = v.InferOutput<typeof PutPartnerEventsRequestSchema>

export const NonPartnerEventBusNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type NonPartnerEventBusNameSchema = v.InferOutput<typeof NonPartnerEventBusNameSchema>

export const ActionSchema = v.pipe(
  v.string(),
  v.regex(/events:[a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const PrincipalSchema = v.pipe(
  v.string(),
  v.regex(/(\d{12}|\*)/),
  v.minCodePoints(1),
  v.maxCodePoints(12),
)

export type PrincipalSchema = v.InferOutput<typeof PrincipalSchema>

export const StatementIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type StatementIdSchema = v.InferOutput<typeof StatementIdSchema>

export const ConditionSchema = v.pipe(
  v.object({
    Type: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of condition. Currently the only supported value is <code>StringEquals</code>.',
        ),
      ),
    ]),
    Key: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the key for the condition. Currently the only supported key is <code>aws:PrincipalOrgID</code>.',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the value for the key. Currently, this must be the ID of the organization.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A JSON string which you can use to limit the event bus permissions you are granting to only accounts that fulfill the condition. Currently, the only supported condition is membership in a certain Amazon Web Services organization. The string must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields. The <code>Value</code> field specifies the ID of the Amazon Web Services organization. Following is an example value for <code>Condition</code>:</p> <p> <code>\'{"Type" : "StringEquals", "Key": "aws:PrincipalOrgID", "Value": "o-1234567890"}\'</code> </p>',
  ),
)

export type ConditionSchema = v.InferOutput<typeof ConditionSchema>

export const PutPermissionRequestSchema = v.partial(
  v.object({
    EventBusName: v.intersect([
      NonPartnerEventBusNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
    Action: v.intersect([
      ActionSchema,
      v.pipe(
        v.any(),
        v.description('The action that you are enabling the other account to perform.'),
      ),
    ]),
    Principal: v.intersect([
      PrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The 12-digit Amazon Web Services account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.</p> <p>If you specify "*" without specifying <code>Condition</code>, avoid creating rules that may match undesirable events. To create more secure rules, make sure that the event pattern for each rule contains an <code>account</code> field with a specific account ID from which to receive events. Rules with an account field do not match any events sent from other accounts.</p>',
        ),
      ),
    ]),
    StatementId: v.intersect([
      StatementIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An identifier string for the external account that you are granting permissions to. If you later want to revoke the permission for this external account, specify this <code>StatementId</code> when you run <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemovePermission.html">RemovePermission</a>.</p> <note> <p>Each <code>StatementId</code> must be unique.</p> </note>',
        ),
      ),
    ]),
    Condition: v.intersect([
      ConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This parameter enables you to limit the permission to accounts that fulfill a certain condition, such as being a member of a certain Amazon Web Services organization. For more information about Amazon Web Services Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What Is Amazon Web Services Organizations</a> in the <i>Amazon Web Services Organizations User Guide</i>.</p> <p>If you specify <code>Condition</code> with an Amazon Web Services organization ID, and specify "*" as the value for <code>Principal</code>, you grant permission to all the accounts in the named organization.</p> <p>The <code>Condition</code> is a JSON string which must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields.</p>',
        ),
      ),
    ]),
    Policy: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string that describes the permission policy statement. You can include a <code>Policy</code> parameter in the request instead of using the <code>StatementId</code>, <code>Action</code>, <code>Principal</code>, or <code>Condition</code> parameters.',
        ),
      ),
    ]),
  }),
)

export type PutPermissionRequestSchema = v.InferOutput<typeof PutPermissionRequestSchema>

export const PolicyLengthExceededExceptionSchema = v.any()

export type PolicyLengthExceededExceptionSchema = v.InferOutput<
  typeof PolicyLengthExceededExceptionSchema
>

export const PutRuleResponseSchema = v.partial(
  v.object({
    RuleArn: v.intersect([
      RuleArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
    ]),
  }),
)

export type PutRuleResponseSchema = v.InferOutput<typeof PutRuleResponseSchema>

export const PutRuleRequestSchema = v.object({
  Name: v.intersect([
    RuleNameSchema,
    v.pipe(v.any(), v.description('The name of the rule that you are creating or updating.')),
  ]),
  ScheduleExpression: v.optional(
    v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scheduling expression. For example, "cron(0 20 * * ? *)" or "rate(5 minutes)".',
        ),
      ),
    ]),
  ),
  EventPattern: v.optional(
    v.intersect([
      EventPatternSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html">Amazon EventBridge event patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        ),
      ),
    ]),
  ),
  State: v.optional(
    v.intersect([
      RuleStateSchema,
      v.pipe(v.any(), v.description('Indicates whether the rule is enabled or disabled.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      RuleDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the rule.')),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Resource Name (ARN) of the IAM role associated with the rule.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of key-value pairs to associate with the rule.')),
    ]),
  ),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus to associate with this rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
})

export type PutRuleRequestSchema = v.InferOutput<typeof PutRuleRequestSchema>

export const PutTargetsResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      TargetId: v.intersect([
        TargetIdSchema,
        v.pipe(v.any(), v.description('The ID of the target.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code that indicates why the target addition failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The error message that explains why the target addition failed.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a target that failed to be added to a rule.'),
)

export type PutTargetsResultEntrySchema = v.InferOutput<typeof PutTargetsResultEntrySchema>

export const PutTargetsResultEntryListSchema = v.array(PutTargetsResultEntrySchema)

export type PutTargetsResultEntryListSchema = v.InferOutput<typeof PutTargetsResultEntryListSchema>

export const PutTargetsResponseSchema = v.partial(
  v.object({
    FailedEntryCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of failed entries.')),
    ]),
    FailedEntries: v.intersect([
      PutTargetsResultEntryListSchema,
      v.pipe(v.any(), v.description('The failed target entries.')),
    ]),
  }),
)

export type PutTargetsResponseSchema = v.InferOutput<typeof PutTargetsResponseSchema>

export const PutTargetsRequestSchema = v.object({
  Rule: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
  Targets: v.intersect([
    TargetListSchema,
    v.pipe(v.any(), v.description('The targets to update or add to the rule.')),
  ]),
})

export type PutTargetsRequestSchema = v.InferOutput<typeof PutTargetsRequestSchema>

export const RemovePermissionRequestSchema = v.partial(
  v.object({
    StatementId: v.intersect([
      StatementIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statement ID corresponding to the account that is no longer allowed to put events to the default event bus.',
        ),
      ),
    ]),
    RemoveAllPermissions: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Specifies whether to remove all permissions.')),
    ]),
    EventBusName: v.intersect([
      NonPartnerEventBusNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the event bus to revoke permissions for. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  }),
)

export type RemovePermissionRequestSchema = v.InferOutput<typeof RemovePermissionRequestSchema>

export const RemoveTargetsResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      TargetId: v.intersect([
        TargetIdSchema,
        v.pipe(v.any(), v.description('The ID of the target.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code that indicates why the target removal failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The error message that explains why the target removal failed.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a target that failed to be removed from a rule.'),
)

export type RemoveTargetsResultEntrySchema = v.InferOutput<typeof RemoveTargetsResultEntrySchema>

export const RemoveTargetsResultEntryListSchema = v.array(RemoveTargetsResultEntrySchema)

export type RemoveTargetsResultEntryListSchema = v.InferOutput<
  typeof RemoveTargetsResultEntryListSchema
>

export const RemoveTargetsResponseSchema = v.partial(
  v.object({
    FailedEntryCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of failed entries.')),
    ]),
    FailedEntries: v.intersect([
      RemoveTargetsResultEntryListSchema,
      v.pipe(v.any(), v.description('The failed target entries.')),
    ]),
  }),
)

export type RemoveTargetsResponseSchema = v.InferOutput<typeof RemoveTargetsResponseSchema>

export const TargetIdListSchema = v.pipe(v.array(TargetIdSchema), v.minLength(1), v.maxLength(100))

export type TargetIdListSchema = v.InferOutput<typeof TargetIdListSchema>

export const RemoveTargetsRequestSchema = v.object({
  Rule: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
  EventBusName: v.optional(
    v.intersect([
      EventBusNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        ),
      ),
    ]),
  ),
  Ids: v.intersect([
    TargetIdListSchema,
    v.pipe(v.any(), v.description('The IDs of the targets to remove from the rule.')),
  ]),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to remove targets. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        ),
      ),
    ]),
  ),
})

export type RemoveTargetsRequestSchema = v.InferOutput<typeof RemoveTargetsRequestSchema>

export const StartReplayResponseSchema = v.partial(
  v.object({
    ReplayArn: v.intersect([
      ReplayArnSchema,
      v.pipe(v.any(), v.description('The ARN of the replay.')),
    ]),
    State: v.intersect([
      ReplayStateSchema,
      v.pipe(v.any(), v.description('The state of the replay.')),
    ]),
    StateReason: v.intersect([
      ReplayStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the replay is in the state.')),
    ]),
    ReplayStartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the replay started.')),
    ]),
  }),
)

export type StartReplayResponseSchema = v.InferOutput<typeof StartReplayResponseSchema>

export const StartReplayRequestSchema = v.object({
  ReplayName: v.intersect([
    ReplayNameSchema,
    v.pipe(v.any(), v.description('The name of the replay to start.')),
  ]),
  Description: v.optional(
    v.intersect([
      ReplayDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the replay to start.')),
    ]),
  ),
  EventSourceArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the archive to replay events from.')),
  ]),
  EventStartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'A time stamp for the time to start replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      ),
    ),
  ]),
  EventEndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'A time stamp for the time to stop replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      ),
    ),
  ]),
  Destination: v.intersect([
    ReplayDestinationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>ReplayDestination</code> object that includes details about the destination for the replay.',
      ),
    ),
  ]),
})

export type StartReplayRequestSchema = v.InferOutput<typeof StartReplayRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description("The ARN of the EventBridge resource that you're adding tags to."),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The list of key-value pairs to associate with the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const TestEventPatternResponseSchema = v.partial(
  v.object({
    Result: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether the event matches the event pattern.')),
    ]),
  }),
)

export type TestEventPatternResponseSchema = v.InferOutput<typeof TestEventPatternResponseSchema>

export const TestEventPatternRequestSchema = v.object({
  EventPattern: v.intersect([
    EventPatternSchema,
    v.pipe(
      v.any(),
      v.description(
        'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
      ),
    ),
  ]),
  Event: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The event, in JSON format, to test against the event pattern. The JSON must follow the format specified in <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/aws-events.html">Amazon Web Services Events</a>, and the following fields are mandatory:</p> <ul> <li> <p> <code>id</code> </p> </li> <li> <p> <code>account</code> </p> </li> <li> <p> <code>source</code> </p> </li> <li> <p> <code>time</code> </p> </li> <li> <p> <code>region</code> </p> </li> <li> <p> <code>resources</code> </p> </li> <li> <p> <code>detail-type</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type TestEventPatternRequestSchema = v.InferOutput<typeof TestEventPatternRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the EventBridge resource from which you are removing tags.'),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The list of tag keys to remove from the resource.')),
  ]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApiDestinationResponseSchema = v.partial(
  v.object({
    ApiDestinationArn: v.intersect([
      ApiDestinationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the API destination that was updated.')),
    ]),
    ApiDestinationState: v.intersect([
      ApiDestinationStateSchema,
      v.pipe(v.any(), v.description('The state of the API destination that was updated.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the API destination was created.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the API destination was last modified.'),
      ),
    ]),
  }),
)

export type UpdateApiDestinationResponseSchema = v.InferOutput<
  typeof UpdateApiDestinationResponseSchema
>

export const UpdateApiDestinationRequestSchema = v.object({
  Name: v.intersect([
    ApiDestinationNameSchema,
    v.pipe(v.any(), v.description('The name of the API destination to update.')),
  ]),
  Description: v.optional(
    v.intersect([
      ApiDestinationDescriptionSchema,
      v.pipe(v.any(), v.description('The name of the API destination to update.')),
    ]),
  ),
  ConnectionArn: v.optional(
    v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the connection to use for the API destination.')),
    ]),
  ),
  InvocationEndpoint: v.optional(
    v.intersect([
      HttpsEndpointSchema,
      v.pipe(v.any(), v.description('The URL to the endpoint to use for the API destination.')),
    ]),
  ),
  HttpMethod: v.optional(
    v.intersect([
      ApiDestinationHttpMethodSchema,
      v.pipe(v.any(), v.description('The method to use for the API destination.')),
    ]),
  ),
  InvocationRateLimitPerSecond: v.optional(
    v.intersect([
      ApiDestinationInvocationRateLimitPerSecondSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of invocations per second to send to the API destination.',
        ),
      ),
    ]),
  ),
})

export type UpdateApiDestinationRequestSchema = v.InferOutput<
  typeof UpdateApiDestinationRequestSchema
>

export const UpdateArchiveResponseSchema = v.partial(
  v.object({
    ArchiveArn: v.intersect([
      ArchiveArnSchema,
      v.pipe(v.any(), v.description('The ARN of the archive.')),
    ]),
    State: v.intersect([
      ArchiveStateSchema,
      v.pipe(v.any(), v.description('The state of the archive.')),
    ]),
    StateReason: v.intersect([
      ArchiveStateReasonSchema,
      v.pipe(v.any(), v.description('The reason that the archive is in the current state.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the archive was updated.')),
    ]),
  }),
)

export type UpdateArchiveResponseSchema = v.InferOutput<typeof UpdateArchiveResponseSchema>

export const UpdateArchiveRequestSchema = v.object({
  ArchiveName: v.intersect([
    ArchiveNameSchema,
    v.pipe(v.any(), v.description('The name of the archive to update.')),
  ]),
  Description: v.optional(
    v.intersect([
      ArchiveDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the archive.')),
    ]),
  ),
  EventPattern: v.optional(
    v.intersect([
      EventPatternSchema,
      v.pipe(
        v.any(),
        v.description('The event pattern to use to filter events sent to the archive.'),
      ),
    ]),
  ),
  RetentionDays: v.optional(
    v.intersect([
      RetentionDaysSchema,
      v.pipe(v.any(), v.description('The number of days to retain events in the archive.')),
    ]),
  ),
})

export type UpdateArchiveRequestSchema = v.InferOutput<typeof UpdateArchiveRequestSchema>

export const UpdateConnectionResponseSchema = v.partial(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the connection that was updated.')),
    ]),
    ConnectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(v.any(), v.description('The state of the connection that was updated.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A time stamp for the time that the connection was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last modified.'),
      ),
    ]),
    LastAuthorizedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A time stamp for the time that the connection was last authorized.'),
      ),
    ]),
  }),
)

export type UpdateConnectionResponseSchema = v.InferOutput<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionBasicAuthRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(v.any(), v.description('The user name to use for Basic authorization.')),
      ]),
      Password: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password associated with the user name to use for Basic authorization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Basic authorization parameters for the connection.'),
)

export type UpdateConnectionBasicAuthRequestParametersSchema = v.InferOutput<
  typeof UpdateConnectionBasicAuthRequestParametersSchema
>

export const UpdateConnectionOAuthClientRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      ClientID: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(v.any(), v.description('The client ID to use for OAuth authorization.')),
      ]),
      ClientSecret: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The client secret assciated with the client ID to use for OAuth authorization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the OAuth authorization parameters to use for the connection.'),
)

export type UpdateConnectionOAuthClientRequestParametersSchema = v.InferOutput<
  typeof UpdateConnectionOAuthClientRequestParametersSchema
>

export const UpdateConnectionOAuthRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      ClientParameters: v.intersect([
        UpdateConnectionOAuthClientRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>UpdateConnectionOAuthClientRequestParameters</code> object that contains the client parameters to use for the connection when OAuth is specified as the authorization type.',
          ),
        ),
      ]),
      AuthorizationEndpoint: v.intersect([
        HttpsEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
          ),
        ),
      ]),
      HttpMethod: v.intersect([
        ConnectionOAuthHttpMethodSchema,
        v.pipe(v.any(), v.description('The method used to connect to the HTTP endpoint.')),
      ]),
      OAuthHttpParameters: v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description('The additional HTTP parameters used for the OAuth authorization request.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the OAuth request parameters to use for the connection.'),
)

export type UpdateConnectionOAuthRequestParametersSchema = v.InferOutput<
  typeof UpdateConnectionOAuthRequestParametersSchema
>

export const UpdateConnectionApiKeyAuthRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      ApiKeyName: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(v.any(), v.description('The name of the API key to use for authorization.')),
      ]),
      ApiKeyValue: v.intersect([
        AuthHeaderParametersSchema,
        v.pipe(
          v.any(),
          v.description('The value associated with teh API key to use for authorization.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the API key authorization parameters to use to update the connection.'),
)

export type UpdateConnectionApiKeyAuthRequestParametersSchema = v.InferOutput<
  typeof UpdateConnectionApiKeyAuthRequestParametersSchema
>

export const UpdateConnectionAuthRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      BasicAuthParameters: v.intersect([
        UpdateConnectionBasicAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>UpdateConnectionBasicAuthRequestParameters</code> object that contains the authorization parameters for Basic authorization.',
          ),
        ),
      ]),
      OAuthParameters: v.intersect([
        UpdateConnectionOAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>UpdateConnectionOAuthRequestParameters</code> object that contains the authorization parameters for OAuth authorization.',
          ),
        ),
      ]),
      ApiKeyAuthParameters: v.intersect([
        UpdateConnectionApiKeyAuthRequestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>UpdateConnectionApiKeyAuthRequestParameters</code> object that contains the authorization parameters for API key authorization.',
          ),
        ),
      ]),
      InvocationHttpParameters: v.intersect([
        ConnectionHttpParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ConnectionHttpParameters</code> object that contains the additional parameters to use for the connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the additional parameters to use for the connection.'),
)

export type UpdateConnectionAuthRequestParametersSchema = v.InferOutput<
  typeof UpdateConnectionAuthRequestParametersSchema
>

export const UpdateConnectionRequestSchema = v.object({
  Name: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the connection to update.')),
  ]),
  Description: v.optional(
    v.intersect([
      ConnectionDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the connection.')),
    ]),
  ),
  AuthorizationType: v.optional(
    v.intersect([
      ConnectionAuthorizationTypeSchema,
      v.pipe(v.any(), v.description('The type of authorization to use for the connection.')),
    ]),
  ),
  AuthParameters: v.optional(
    v.intersect([
      UpdateConnectionAuthRequestParametersSchema,
      v.pipe(v.any(), v.description('The authorization parameters to use for the connection.')),
    ]),
  ),
})

export type UpdateConnectionRequestSchema = v.InferOutput<typeof UpdateConnectionRequestSchema>

export const UpdateEndpointResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      EndpointNameSchema,
      v.pipe(v.any(), v.description('The name of the endpoint you updated in this request.')),
    ]),
    Arn: v.intersect([
      EndpointArnSchema,
      v.pipe(v.any(), v.description('The ARN of the endpoint you updated in this request.')),
    ]),
    RoutingConfig: v.intersect([
      RoutingConfigSchema,
      v.pipe(v.any(), v.description('The routing configuration you updated in this request.')),
    ]),
    ReplicationConfig: v.intersect([
      ReplicationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether event replication was enabled or disabled for the endpoint you updated in this request.',
        ),
      ),
    ]),
    EventBuses: v.intersect([
      EndpointEventBusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event buses used for replication for the endpoint you updated in this request.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role used by event replication for the endpoint you updated in this request.',
        ),
      ),
    ]),
    EndpointId: v.intersect([
      EndpointIdSchema,
      v.pipe(v.any(), v.description('The ID of the endpoint you updated in this request.')),
    ]),
    EndpointUrl: v.intersect([
      EndpointUrlSchema,
      v.pipe(v.any(), v.description('The URL of the endpoint you updated in this request.')),
    ]),
    State: v.intersect([
      EndpointStateSchema,
      v.pipe(v.any(), v.description('The state of the endpoint you updated in this request.')),
    ]),
  }),
)

export type UpdateEndpointResponseSchema = v.InferOutput<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = v.object({
  Name: v.intersect([
    EndpointNameSchema,
    v.pipe(v.any(), v.description('The name of the endpoint you want to update.')),
  ]),
  Description: v.optional(
    v.intersect([
      EndpointDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the endpoint.')),
    ]),
  ),
  RoutingConfig: v.optional(
    v.intersect([
      RoutingConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configure the routing policy, including the health check and secondary Region.',
        ),
      ),
    ]),
  ),
  ReplicationConfig: v.optional(
    v.intersect([
      ReplicationConfigSchema,
      v.pipe(
        v.any(),
        v.description('Whether event replication was enabled or disabled by this request.'),
      ),
    ]),
  ),
  EventBuses: v.optional(
    v.intersect([
      EndpointEventBusListSchema,
      v.pipe(v.any(), v.description('Define event buses used for replication.')),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the role used by event replication for this request.'),
      ),
    ]),
  ),
})

export type UpdateEndpointRequestSchema = v.InferOutput<typeof UpdateEndpointRequestSchema>

export const InputTransformerPathKeySchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9\_\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type InputTransformerPathKeySchema = v.InferOutput<typeof InputTransformerPathKeySchema>
