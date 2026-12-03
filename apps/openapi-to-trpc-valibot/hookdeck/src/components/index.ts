import * as v from 'valibot'

export const OrderByDirectionSchema = v.union([
  v.literal('asc'),
  v.literal('desc'),
  v.literal('ASC'),
  v.literal('DESC'),
])

export type OrderByDirectionSchema = v.InferOutput<typeof OrderByDirectionSchema>

export const SeekPaginationSchema = v.partial(
  v.strictObject({
    order_by: v.union([v.string(), v.array(v.string())]),
    dir: v.union([OrderByDirectionSchema, v.array(OrderByDirectionSchema)]),
    limit: v.pipe(v.number(), v.integer()),
    prev: v.string(),
    next: v.string(),
  }),
)

export type SeekPaginationSchema = v.InferOutput<typeof SeekPaginationSchema>

export const IssueTypeSchema = v.pipe(
  v.picklist(['delivery', 'transformation', 'backpressure']),
  v.description('Issue type'),
)

export type IssueTypeSchema = v.InferOutput<typeof IssueTypeSchema>

export const IssueTriggerStrategySchema = v.pipe(
  v.picklist(['first_attempt', 'final_attempt']),
  v.description('The strategy uses to open the issue'),
)

export type IssueTriggerStrategySchema = v.InferOutput<typeof IssueTriggerStrategySchema>

export const IssueTriggerDeliveryConfigsSchema = v.pipe(
  v.strictObject({
    strategy: IssueTriggerStrategySchema,
    connections: v.pipe(
      v.union([v.string(), v.array(v.string())]),
      v.description(
        'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
      ),
    ),
  }),
  v.description("Configurations for a 'delivery' issue trigger"),
)

export type IssueTriggerDeliveryConfigsSchema = v.InferOutput<
  typeof IssueTriggerDeliveryConfigsSchema
>

export const TransformationExecutionLogLevelSchema = v.pipe(
  v.picklist(['debug', 'info', 'warn', 'error', 'fatal']),
  v.description('The minimum log level to open the issue on'),
)

export type TransformationExecutionLogLevelSchema = v.InferOutput<
  typeof TransformationExecutionLogLevelSchema
>

export const IssueTriggerTransformationConfigsSchema = v.pipe(
  v.strictObject({
    log_level: TransformationExecutionLogLevelSchema,
    transformations: v.pipe(
      v.union([v.string(), v.array(v.string())]),
      v.description(
        'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
      ),
    ),
  }),
  v.description("Configurations for a 'Transformation' issue trigger"),
)

export type IssueTriggerTransformationConfigsSchema = v.InferOutput<
  typeof IssueTriggerTransformationConfigsSchema
>

export const IssueTriggerBackpressureDelaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60000), v.maxValue(86400000)),
  v.description(
    'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
  ),
)

export type IssueTriggerBackpressureDelaySchema = v.InferOutput<
  typeof IssueTriggerBackpressureDelaySchema
>

export const IssueTriggerBackpressureConfigsSchema = v.pipe(
  v.strictObject({
    delay: IssueTriggerBackpressureDelaySchema,
    destinations: v.pipe(
      v.union([v.string(), v.array(v.string())]),
      v.description(
        'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
      ),
    ),
  }),
  v.description("Configurations for a 'Backpressure' issue trigger"),
)

export type IssueTriggerBackpressureConfigsSchema = v.InferOutput<
  typeof IssueTriggerBackpressureConfigsSchema
>

export const IssueTriggerReferenceSchema = v.pipe(
  v.union([
    IssueTriggerDeliveryConfigsSchema,
    IssueTriggerTransformationConfigsSchema,
    IssueTriggerBackpressureConfigsSchema,
  ]),
  v.description('Configuration object for the specific issue type selected'),
)

export type IssueTriggerReferenceSchema = v.InferOutput<typeof IssueTriggerReferenceSchema>

export const IssueTriggerSlackChannelSchema = v.pipe(
  v.strictObject({ channel_name: v.pipe(v.string(), v.description('Channel name')) }),
  v.description('Slack channel for an issue trigger'),
)

export type IssueTriggerSlackChannelSchema = v.InferOutput<typeof IssueTriggerSlackChannelSchema>

export const IssueTriggerIntegrationChannelSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.description('Integration channel for an issue trigger'),
)

export type IssueTriggerIntegrationChannelSchema = v.InferOutput<
  typeof IssueTriggerIntegrationChannelSchema
>

export const IssueTriggerEmailChannelSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.description('Email channel for an issue trigger'),
)

export type IssueTriggerEmailChannelSchema = v.InferOutput<typeof IssueTriggerEmailChannelSchema>

export const IssueTriggerChannelsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.strictObject({
        slack: IssueTriggerSlackChannelSchema,
        opsgenie: IssueTriggerIntegrationChannelSchema,
        email: IssueTriggerEmailChannelSchema,
      }),
    ),
  ),
  v.description('Notification channels object for the specific channel type'),
)

export type IssueTriggerChannelsSchema = v.InferOutput<typeof IssueTriggerChannelsSchema>

export const IssueTriggerSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the issue trigger')),
  team_id: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the project'))),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional unique name to use as reference when using the API'),
    ),
  ),
  type: IssueTypeSchema,
  configs: IssueTriggerReferenceSchema,
  channels: v.optional(IssueTriggerChannelsSchema),
  disabled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('ISO timestamp for when the issue trigger was disabled'),
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO timestamp for when the issue trigger was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO timestamp for when the issue trigger was created'),
  ),
  deleted_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('ISO timestamp for when the issue trigger was deleted'),
    ),
  ),
})

export type IssueTriggerSchema = v.InferOutput<typeof IssueTriggerSchema>

export const IssueTriggerPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(IssueTriggerSchema),
  }),
)

export type IssueTriggerPaginatedResultSchema = v.InferOutput<
  typeof IssueTriggerPaginatedResultSchema
>

export const APIErrorResponseSchema = v.pipe(
  v.strictObject({
    code: v.pipe(v.string(), v.description('Error code')),
    status: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Status code'),
    ),
    message: v.pipe(v.string(), v.description('Error description')),
    data: v.optional(v.nullable(v.partial(v.object({})))),
  }),
  v.description('Error response model'),
)

export type APIErrorResponseSchema = v.InferOutput<typeof APIErrorResponseSchema>

export const OperatorsSchema = v.partial(
  v.strictObject({
    gt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    gte: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    le: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lte: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    any: v.boolean(),
  }),
)

export type OperatorsSchema = v.InferOutput<typeof OperatorsSchema>

export const DeletedIssueTriggerResponseSchema = v.strictObject({ id: v.string() })

export type DeletedIssueTriggerResponseSchema = v.InferOutput<
  typeof DeletedIssueTriggerResponseSchema
>

export const AttemptTriggerSchema = v.pipe(
  v.nullable(v.picklist(['INITIAL', 'MANUAL', 'BULK_RETRY', 'UNPAUSE', 'AUTOMATIC'])),
  v.description('How the attempt was triggered'),
)

export type AttemptTriggerSchema = v.InferOutput<typeof AttemptTriggerSchema>

export const AttemptErrorCodesSchema = v.pipe(
  v.picklist([
    'CANCELLED',
    'TIMEOUT',
    'NOT_FOUND',
    'CONNECTION_REFUSED',
    'CONNECTION_RESET',
    'MISSING_URL',
    'CLI',
    'CLI_UNAVAILABLE',
    'SELF_SIGNED_CERT',
    'ERR_TLS_CERT_ALTNAME_INVALID',
    'ERR_SSL_WRONG_VERSION_NUMBER',
    'SSL_ERROR_CA_UNKNOWN',
    'TTL_EXPIRED',
    'DATA_ARCHIVED',
    'SSL_CERT_EXPIRED',
    'BULK_RETRY_CANCELLED',
    'DNS_LOOKUP_FAILED',
    'HOST_UNREACHABLE',
    'PROTOCOL_ERROR',
    'SOCKET_CLOSED',
    'OAUTH2_HANDSHAKE_FAILED',
    'UNKNOWN',
  ]),
  v.description('Error code of the delivery attempt'),
)

export type AttemptErrorCodesSchema = v.InferOutput<typeof AttemptErrorCodesSchema>

export const AttemptStatusSchema = v.pipe(
  v.picklist(['FAILED', 'SUCCESSFUL']),
  v.description('Attempt status'),
)

export type AttemptStatusSchema = v.InferOutput<typeof AttemptStatusSchema>

export const EventAttemptSchema = v.nullable(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Attempt ID')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    event_id: v.pipe(v.string(), v.description('Event ID')),
    destination_id: v.pipe(v.string(), v.description('Destination ID')),
    response_status: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description("Attempt's HTTP response code"),
      ),
    ),
    attempt_number: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Sequential number of attempts (up to and including this one) made for the associated event',
        ),
      ),
    ),
    trigger: v.optional(AttemptTriggerSchema),
    error_code: v.optional(AttemptErrorCodesSchema),
    body: v.optional(
      v.union([
        v.pipe(
          v.nullable(v.partial(v.object({}))),
          v.description('Response body from the destination'),
        ),
        v.pipe(v.nullable(v.string()), v.description('Response body from the destination')),
      ]),
    ),
    requested_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('URL of the destination where delivery was attempted'),
      ),
    ),
    http_method: v.optional(
      v.pipe(
        v.nullable(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
        v.description('HTTP method used to deliver the attempt'),
      ),
    ),
    bulk_retry_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('ID of associated bulk retry')),
    ),
    status: AttemptStatusSchema,
    successful_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the attempt was successful'),
      ),
    ),
    delivered_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the attempt was delivered'),
      ),
    ),
    responded_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the destination responded to this attempt'),
      ),
    ),
    delivery_latency: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Time elapsed between attempt initiation and final delivery (in ms)'),
      ),
    ),
    response_latency: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Time elapsed between attempt initiation and a response from the destination (in ms)',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the attempt was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the attempt was created'),
    ),
  }),
)

export type EventAttemptSchema = v.InferOutput<typeof EventAttemptSchema>

export const EventAttemptPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(EventAttemptSchema),
  }),
)

export type EventAttemptPaginatedResultSchema = v.InferOutput<
  typeof EventAttemptPaginatedResultSchema
>

export const ShortEventDataSchema = v.pipe(
  v.nullable(
    v.strictObject({
      path: v.pipe(v.string(), v.description('Request path')),
      query: v.pipe(v.nullable(v.string()), v.description('Raw query param string')),
      parsed_query: v.pipe(
        v.nullable(v.union([v.nullable(v.string()), v.partial(v.object({}))])),
        v.description('JSON representation of query params'),
      ),
      headers: v.pipe(
        v.nullable(
          v.union([
            v.string(),
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.nullable(v.string()), value).success,
                ),
              ),
            ),
          ]),
        ),
        v.description('JSON representation of the headers'),
      ),
      body: v.pipe(
        v.nullable(v.union([v.string(), v.partial(v.object({})), v.array(v.any())])),
        v.description('JSON or string representation of the body'),
      ),
      is_large_payload: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the payload is considered large payload and not searchable'),
        ),
      ),
    }),
  ),
  v.description('Request data'),
)

export type ShortEventDataSchema = v.InferOutput<typeof ShortEventDataSchema>

export const BookmarkSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the bookmark')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
  event_data_id: v.pipe(v.string(), v.description('ID of the bookmarked event data')),
  label: v.pipe(v.string(), v.description('Descriptive name of the bookmark')),
  alias: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Alternate alias for the bookmark')),
  ),
  data: v.optional(ShortEventDataSchema),
  last_used_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the bookmark was last manually triggered'),
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the bookmark was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the bookmark was created'),
  ),
})

export type BookmarkSchema = v.InferOutput<typeof BookmarkSchema>

export const BookmarkPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(BookmarkSchema),
  }),
)

export type BookmarkPaginatedResultSchema = v.InferOutput<typeof BookmarkPaginatedResultSchema>

export const RawBodySchema = v.strictObject({ body: v.string() })

export type RawBodySchema = v.InferOutput<typeof RawBodySchema>

export const EventStatusSchema = v.picklist(['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED'])

export type EventStatusSchema = v.InferOutput<typeof EventStatusSchema>

export const EventSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the event')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
  source_id: v.pipe(v.string(), v.description('ID of the associated source')),
  destination_id: v.pipe(v.string(), v.description('ID of the associated destination')),
  event_data_id: v.pipe(v.string(), v.description('ID of the event data')),
  request_id: v.pipe(v.string(), v.description('ID of the request that created the event')),
  attempts: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of delivery attempts made'),
  ),
  last_attempt_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the most recently attempted retry'),
  ),
  next_attempt_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the next scheduled retry'),
  ),
  response_status: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Event status')),
  ),
  error_code: v.optional(AttemptErrorCodesSchema),
  status: EventStatusSchema,
  successful_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the latest successful attempt'),
  ),
  cli_id: v.pipe(v.nullable(v.string()), v.description('ID of the CLI the event is sent to')),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the event was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the event was created'),
  ),
  data: v.optional(ShortEventDataSchema),
})

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventArraySchema = v.array(EventSchema)

export type EventArraySchema = v.InferOutput<typeof EventArraySchema>

export const DeletedBookmarkResponseSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('Bookmark ID')),
})

export type DeletedBookmarkResponseSchema = v.InferOutput<typeof DeletedBookmarkResponseSchema>

export const DestinationRateLimitPeriodSchema = v.pipe(
  v.optional(v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])), 'second'),
  v.description(
    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
  ),
)

export type DestinationRateLimitPeriodSchema = v.InferOutput<
  typeof DestinationRateLimitPeriodSchema
>

export const DestinationHTTPMethodSchema = v.pipe(
  v.nullable(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
  v.description(
    'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
  ),
)

export type DestinationHTTPMethodSchema = v.InferOutput<typeof DestinationHTTPMethodSchema>

export const DestinationAuthMethodSignatureConfigSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.description("Empty config for the destination's auth method"),
)

export type DestinationAuthMethodSignatureConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodSignatureConfigSchema
>

export const AuthHookdeckSignatureSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('HOOKDECK_SIGNATURE'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodSignatureConfigSchema),
  }),
  v.description('Hookdeck Signature'),
)

export type AuthHookdeckSignatureSchema = v.InferOutput<typeof AuthHookdeckSignatureSchema>

export const DestinationAuthMethodBasicAuthConfigSchema = v.pipe(
  v.strictObject({
    username: v.pipe(v.string(), v.description('Username for basic auth')),
    password: v.pipe(v.string(), v.description('Password for basic auth')),
  }),
  v.description("Basic auth config for the destination's auth method"),
)

export type DestinationAuthMethodBasicAuthConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodBasicAuthConfigSchema
>

export const AuthBasicAuthSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('BASIC_AUTH'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodBasicAuthConfigSchema),
  }),
  v.description('Basic Auth'),
)

export type AuthBasicAuthSchema = v.InferOutput<typeof AuthBasicAuthSchema>

export const DestinationAuthMethodApiKeyConfigSchema = v.pipe(
  v.strictObject({
    key: v.pipe(v.string(), v.description('Key for the API key auth')),
    api_key: v.pipe(v.string(), v.description('API key for the API key auth')),
    to: v.pipe(
      v.optional(v.picklist(['header', 'query']), 'header'),
      v.description('Whether the API key should be sent as a header or a query parameter'),
    ),
  }),
  v.description("API key config for the destination's auth method"),
)

export type DestinationAuthMethodApiKeyConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodApiKeyConfigSchema
>

export const AuthAPIKeySchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('API_KEY'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodApiKeyConfigSchema),
  }),
  v.description('API Key'),
)

export type AuthAPIKeySchema = v.InferOutput<typeof AuthAPIKeySchema>

export const DestinationAuthMethodBearerTokenConfigSchema = v.pipe(
  v.strictObject({ token: v.pipe(v.string(), v.description('Token for the bearer token auth')) }),
  v.description("Bearer token config for the destination's auth method"),
)

export type DestinationAuthMethodBearerTokenConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodBearerTokenConfigSchema
>

export const AuthBearerTokenSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('BEARER_TOKEN'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodBearerTokenConfigSchema),
  }),
  v.description('Bearer Token'),
)

export type AuthBearerTokenSchema = v.InferOutput<typeof AuthBearerTokenSchema>

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = v.pipe(
  v.strictObject({
    client_id: v.pipe(v.string(), v.description('Client id in the auth server')),
    client_secret: v.pipe(v.string(), v.description('Client secret in the auth server')),
    scope: v.optional(v.pipe(v.nullable(v.string()), v.description('Scope to access'))),
    auth_server: v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the auth server')),
    authentication_type: v.pipe(
      v.optional(v.picklist(['basic', 'bearer', 'x-www-form-urlencoded']), 'basic'),
      v.description('Basic (default), Bearer Authentication or x-www-form-urlencoded'),
    ),
  }),
  v.description("OAuth2 Client Credentials config for the destination's auth method"),
)

export type DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema
>

export const AuthOAuth2ClientCredentialsSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('OAUTH2_CLIENT_CREDENTIALS'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodOAuth2ClientCredentialsConfigSchema),
  }),
  v.description('OAuth2 Client Credentials'),
)

export type AuthOAuth2ClientCredentialsSchema = v.InferOutput<
  typeof AuthOAuth2ClientCredentialsSchema
>

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = v.pipe(
  v.strictObject({
    client_id: v.pipe(v.string(), v.description('Client id in the auth server')),
    client_secret: v.pipe(v.string(), v.description('Client secret in the auth server')),
    refresh_token: v.pipe(
      v.string(),
      v.description('Refresh token already returned by the auth server'),
    ),
    scope: v.optional(v.pipe(v.nullable(v.string()), v.description('Scope to access'))),
    auth_server: v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the auth server')),
  }),
  v.description("OAuth2 Authorization Code config for the destination's auth method"),
)

export type DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema
>

export const AuthOAuth2AuthorizationCodeSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('OAUTH2_AUTHORIZATION_CODE'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema),
  }),
  v.description('OAuth2 Authorization Code'),
)

export type AuthOAuth2AuthorizationCodeSchema = v.InferOutput<
  typeof AuthOAuth2AuthorizationCodeSchema
>

export const DestinationAuthMethodCustomSignatureConfigSchema = v.pipe(
  v.strictObject({
    key: v.pipe(v.string(), v.description('Key for the custom signature auth')),
    signing_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
        ),
      ),
    ),
  }),
  v.description("Custom signature config for the destination's auth method"),
)

export type DestinationAuthMethodCustomSignatureConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodCustomSignatureConfigSchema
>

export const AuthCustomSignatureSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('CUSTOM_SIGNATURE'), v.description('Type of auth method')),
    config: DestinationAuthMethodCustomSignatureConfigSchema,
  }),
  v.description('Custom Signature'),
)

export type AuthCustomSignatureSchema = v.InferOutput<typeof AuthCustomSignatureSchema>

export const DestinationAuthMethodAwsSignatureConfigSchema = v.pipe(
  v.strictObject({
    access_key_id: v.pipe(v.string(), v.description('AWS access key id')),
    secret_access_key: v.pipe(v.string(), v.description('AWS secret access key')),
    region: v.optional(v.pipe(v.nullable(v.string()), v.description('AWS region'))),
    service: v.optional(v.pipe(v.nullable(v.string()), v.description('AWS service'))),
  }),
  v.description("AWS Signature config for the destination's auth method"),
)

export type DestinationAuthMethodAwsSignatureConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodAwsSignatureConfigSchema
>

export const AuthAwsSignatureSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('AWS_SIGNATURE'), v.description('Type of auth method')),
    config: v.optional(DestinationAuthMethodAwsSignatureConfigSchema),
  }),
  v.description('AWS Signature'),
)

export type AuthAwsSignatureSchema = v.InferOutput<typeof AuthAwsSignatureSchema>

export const DestinationAuthMethodConfigSchema = v.pipe(
  v.union([
    AuthHookdeckSignatureSchema,
    AuthBasicAuthSchema,
    AuthAPIKeySchema,
    AuthBearerTokenSchema,
    AuthOAuth2ClientCredentialsSchema,
    AuthOAuth2AuthorizationCodeSchema,
    AuthCustomSignatureSchema,
    AuthAwsSignatureSchema,
  ]),
  v.description("Config for the destination's auth method"),
)

export type DestinationAuthMethodConfigSchema = v.InferOutput<
  typeof DestinationAuthMethodConfigSchema
>

export const DestinationSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the destination')),
    name: v.pipe(v.string(), v.description('A unique, human-friendly name for the destination')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Description of the destination')),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    path_forwarding_disabled: v.optional(v.nullable(v.boolean())),
    url: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('HTTP endpoint of the destination'),
      ),
    ),
    cli_path: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
    ),
    rate_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
      ),
    ),
    rate_limit_period: v.optional(DestinationRateLimitPeriodSchema),
    http_method: v.optional(DestinationHTTPMethodSchema),
    auth_method: v.optional(DestinationAuthMethodConfigSchema),
    disabled_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the destination was disabled'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the destination was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the destination was created'),
    ),
  }),
  v.description('Associated [Destination](#destination-object) object'),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchema>

export const DestinationPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(DestinationSchema),
  }),
)

export type DestinationPaginatedResultSchema = v.InferOutput<
  typeof DestinationPaginatedResultSchema
>

export const BatchOperationSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the bulk retry')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  query: v.optional(
    v.pipe(
      v.nullable(
        v.union([
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every(
                (value) => v.safeParse(v.nullable(v.any()), value).success,
              ),
            ),
          ),
          v.nullable(v.string()),
        ]),
      ),
      v.description('Query object to filter records'),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the bulk retry was created'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last time the bulk retry was updated'),
  ),
  cancelled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the bulk retry was cancelled'),
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the bulk retry was completed'),
    ),
  ),
  estimated_batch: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of batches required to complete the bulk retry'),
    ),
  ),
  estimated_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of estimated events to be retried'),
    ),
  ),
  processed_batch: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of batches currently processed'),
    ),
  ),
  completed_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of events that were successfully delivered'),
    ),
  ),
  in_progress: v.pipe(
    v.boolean(),
    v.description('Indicates if the bulk retry is currently in progress'),
  ),
  progress: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('Progression of the batch operations, values 0 - 1'),
    ),
  ),
  failed_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of events that failed to be delivered'),
    ),
  ),
  number: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
})

export type BatchOperationSchema = v.InferOutput<typeof BatchOperationSchema>

export const BatchOperationPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(BatchOperationSchema),
  }),
)

export type BatchOperationPaginatedResultSchema = v.InferOutput<
  typeof BatchOperationPaginatedResultSchema
>

export const EventPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(EventSchema),
  }),
)

export type EventPaginatedResultSchema = v.InferOutput<typeof EventPaginatedResultSchema>

export const RetriedEventSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the event')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
  source_id: v.pipe(v.string(), v.description('ID of the associated source')),
  destination_id: v.pipe(v.string(), v.description('ID of the associated destination')),
  event_data_id: v.pipe(v.string(), v.description('ID of the event data')),
  request_id: v.pipe(v.string(), v.description('ID of the request that created the event')),
  attempts: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of delivery attempts made'),
  ),
  last_attempt_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the most recently attempted retry'),
  ),
  next_attempt_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the next scheduled retry'),
  ),
  response_status: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Event status')),
  ),
  error_code: v.optional(AttemptErrorCodesSchema),
  status: EventStatusSchema,
  successful_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date of the latest successful attempt'),
  ),
  cli_id: v.pipe(v.nullable(v.string()), v.description('ID of the CLI the event is sent to')),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the event was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the event was created'),
  ),
  data: v.optional(ShortEventDataSchema),
})

export type RetriedEventSchema = v.InferOutput<typeof RetriedEventSchema>

export const IntegrationProviderSchema = v.picklist([
  'HMAC',
  'BASIC_AUTH',
  'API_KEY',
  'BRIDGE',
  'CLOUDSIGNAL',
  'COURIER',
  'FRONTAPP',
  'TWITTER',
  'STRIPE',
  'RECHARGE',
  'TWILIO',
  'GITHUB',
  'SHOPIFY',
  'POSTMARK',
  'TYPEFORM',
  'XERO',
  'SVIX',
  'ZOOM',
  'AKENEO',
  'ADYEN',
  'GITLAB',
  'PROPERTY-FINDER',
  'WOOCOMMERCE',
  'OURA',
  'COMMERCELAYER',
  'HUBSPOT',
  'MAILGUN',
  'PERSONA',
  'PIPEDRIVE',
  'SENDGRID',
  'WORKOS',
  'SYNCTERA',
  'AWS_SNS',
  'THREE_D_EYE',
  'TWITCH',
  'ENODE',
  'FAVRO',
  'LINEAR',
  'SHOPLINE',
  'WIX',
  'NMI',
  'ORB',
  'PYLON',
  'REPAY',
  'SQUARE',
  'SOLIDGATE',
  'TRELLO',
  'SANITY',
  'EBAY',
  'TELNYX',
  'DISCORD',
  'TOKENIO',
  'FISERV',
  'BONDSMITH',
  'VERCEL_LOG_DRAINS',
  'VERCEL',
  'TEBEX',
  'SLACK',
  'RAZORPAY',
  'MAILCHIMP',
  'PADDLE',
  'PAYPAL',
  'TREEZOR',
  'PRAXIS',
])

export type IntegrationProviderSchema = v.InferOutput<typeof IntegrationProviderSchema>

export const IntegrationFeatureSchema = v.picklist(['VERIFICATION', 'HANDSHAKE'])

export type IntegrationFeatureSchema = v.InferOutput<typeof IntegrationFeatureSchema>

export const HMACAlgorithmsSchema = v.picklist(['md5', 'sha1', 'sha256', 'sha512'])

export type HMACAlgorithmsSchema = v.InferOutput<typeof HMACAlgorithmsSchema>

export const HMACIntegrationConfigsSchema = v.strictObject({
  webhook_secret_key: v.string(),
  algorithm: HMACAlgorithmsSchema,
  header_key: v.string(),
  encoding: v.picklist(['base64', 'hex']),
})

export type HMACIntegrationConfigsSchema = v.InferOutput<typeof HMACIntegrationConfigsSchema>

export const APIKeyIntegrationConfigsSchema = v.strictObject({
  header_key: v.string(),
  api_key: v.string(),
})

export type APIKeyIntegrationConfigsSchema = v.InferOutput<typeof APIKeyIntegrationConfigsSchema>

export const HandledAPIKeyIntegrationConfigsSchema = v.strictObject({ api_key: v.string() })

export type HandledAPIKeyIntegrationConfigsSchema = v.InferOutput<
  typeof HandledAPIKeyIntegrationConfigsSchema
>

export const HandledHMACConfigsSchema = v.strictObject({ webhook_secret_key: v.string() })

export type HandledHMACConfigsSchema = v.InferOutput<typeof HandledHMACConfigsSchema>

export const BasicAuthIntegrationConfigsSchema = v.strictObject({
  username: v.string(),
  password: v.string(),
})

export type BasicAuthIntegrationConfigsSchema = v.InferOutput<
  typeof BasicAuthIntegrationConfigsSchema
>

export const ShopifyIntegrationConfigsSchema = v.strictObject({ webhook_secret_key: v.string() })

export type ShopifyIntegrationConfigsSchema = v.InferOutput<typeof ShopifyIntegrationConfigsSchema>

export const VercelLogDrainsIntegrationConfigsSchema = v.strictObject({
  webhook_secret_key: v.optional(v.nullable(v.string())),
  vercel_log_drains_secret: v.string(),
})

export type VercelLogDrainsIntegrationConfigsSchema = v.InferOutput<
  typeof VercelLogDrainsIntegrationConfigsSchema
>

export const IntegrationSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the integration')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  label: v.pipe(v.string(), v.description('Label of the integration')),
  provider: IntegrationProviderSchema,
  features: v.pipe(
    v.array(IntegrationFeatureSchema),
    v.description('List of features to enable (see features list below)'),
  ),
  configs: v.pipe(
    v.union([
      HMACIntegrationConfigsSchema,
      APIKeyIntegrationConfigsSchema,
      HandledAPIKeyIntegrationConfigsSchema,
      HandledHMACConfigsSchema,
      BasicAuthIntegrationConfigsSchema,
      ShopifyIntegrationConfigsSchema,
      VercelLogDrainsIntegrationConfigsSchema,
      v.partial(v.strictObject({})),
    ]),
    v.description('Decrypted Key/Value object of the associated configuration for that provider'),
  ),
  sources: v.pipe(
    v.array(v.pipe(v.string(), v.description('ID of the source'))),
    v.description('List of source IDs the integration is attached to'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the integration was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the integration was created'),
  ),
})

export type IntegrationSchema = v.InferOutput<typeof IntegrationSchema>

export const IntegrationPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(IntegrationSchema),
  }),
)

export type IntegrationPaginatedResultSchema = v.InferOutput<
  typeof IntegrationPaginatedResultSchema
>

export const AttachedIntegrationToSourceSchema = v.strictObject({ success: v.boolean() })

export type AttachedIntegrationToSourceSchema = v.InferOutput<
  typeof AttachedIntegrationToSourceSchema
>

export const DetachedIntegrationFromSourceSchema = v.partial(v.strictObject({}))

export type DetachedIntegrationFromSourceSchema = v.InferOutput<
  typeof DetachedIntegrationFromSourceSchema
>

export const DeletedIntegrationSchema = v.strictObject({ id: v.string() })

export type DeletedIntegrationSchema = v.InferOutput<typeof DeletedIntegrationSchema>

export const IssueStatusSchema = v.pipe(
  v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
  v.description('Issue status'),
)

export type IssueStatusSchema = v.InferOutput<typeof IssueStatusSchema>

export const DeliveryIssueAggregationKeysSchema = v.pipe(
  v.strictObject({
    webhook_id: v.array(v.string()),
    response_status: v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    error_code: v.array(AttemptErrorCodesSchema),
  }),
  v.description("Keys used as the aggregation keys a 'delivery' type issue"),
)

export type DeliveryIssueAggregationKeysSchema = v.InferOutput<
  typeof DeliveryIssueAggregationKeysSchema
>

export const DeliveryIssueReferenceSchema = v.pipe(
  v.strictObject({ event_id: v.string(), attempt_id: v.string() }),
  v.description('Reference to the event and attempt an issue is being created for.'),
)

export type DeliveryIssueReferenceSchema = v.InferOutput<typeof DeliveryIssueReferenceSchema>

export const DeliveryIssueDataSchema = v.pipe(
  v.nullable(
    v.partial(v.strictObject({ trigger_event: EventSchema, trigger_attempt: EventAttemptSchema })),
  ),
  v.description('Delivery issue data'),
)

export type DeliveryIssueDataSchema = v.InferOutput<typeof DeliveryIssueDataSchema>

export const DeliveryIssueWithDataSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('Issue ID'),
      v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    status: IssueStatusSchema,
    opened_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was last opened'),
    ),
    first_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was first opened'),
    ),
    last_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue last occured'),
    ),
    last_updated_by: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
    ),
    dismissed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue was dismissed'),
      ),
    ),
    auto_resolved_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: v.optional(v.nullable(v.string())),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO timestamp for when the issue was last updated'),
    ),
    created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
    type: v.literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
    data: v.optional(DeliveryIssueDataSchema),
  }),
  v.description('Delivery issue'),
)

export type DeliveryIssueWithDataSchema = v.InferOutput<typeof DeliveryIssueWithDataSchema>

export const TransformationIssueAggregationKeysSchema = v.pipe(
  v.strictObject({
    transformation_id: v.array(v.string()),
    log_level: TransformationExecutionLogLevelSchema,
  }),
  v.description("Keys used as the aggregation keys a 'transformation' type issue"),
)

export type TransformationIssueAggregationKeysSchema = v.InferOutput<
  typeof TransformationIssueAggregationKeysSchema
>

export const TransformationIssueReferenceSchema = v.pipe(
  v.strictObject({
    transformation_execution_id: v.string(),
    trigger_event_request_transformation_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Deprecated but still found on historical issues'),
      ),
    ),
  }),
  v.description('Reference to the event request transformation an issue is being created for.'),
)

export type TransformationIssueReferenceSchema = v.InferOutput<
  typeof TransformationIssueReferenceSchema
>

export const ConsoleLineSchema = v.strictObject({
  type: v.picklist(['error', 'log', 'warn', 'info', 'debug']),
  message: v.string(),
})

export type ConsoleLineSchema = v.InferOutput<typeof ConsoleLineSchema>

export const TransformationExecutionSchema = v.strictObject({
  id: v.string(),
  transformed_event_data_id: v.string(),
  original_event_data_id: v.string(),
  transformation_id: v.string(),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  webhook_id: v.string(),
  log_level: TransformationExecutionLogLevelSchema,
  logs: v.array(ConsoleLineSchema),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  original_event_data: v.optional(ShortEventDataSchema),
  transformed_event_data: v.optional(ShortEventDataSchema),
  issue_id: v.optional(v.nullable(v.string())),
})

export type TransformationExecutionSchema = v.InferOutput<typeof TransformationExecutionSchema>

export const TransformationIssueDataSchema = v.pipe(
  v.nullable(
    v.strictObject({
      transformation_execution: TransformationExecutionSchema,
      trigger_attempt: v.optional(EventAttemptSchema),
    }),
  ),
  v.description('Transformation issue data'),
)

export type TransformationIssueDataSchema = v.InferOutput<typeof TransformationIssueDataSchema>

export const TransformationIssueWithDataSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('Issue ID'),
      v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    status: IssueStatusSchema,
    opened_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was last opened'),
    ),
    first_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was first opened'),
    ),
    last_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue last occured'),
    ),
    last_updated_by: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
    ),
    dismissed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue was dismissed'),
      ),
    ),
    auto_resolved_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: v.optional(v.nullable(v.string())),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO timestamp for when the issue was last updated'),
    ),
    created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
    type: v.literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
    data: v.optional(TransformationIssueDataSchema),
  }),
  v.description('Transformation issue'),
)

export type TransformationIssueWithDataSchema = v.InferOutput<
  typeof TransformationIssueWithDataSchema
>

export const IssueWithDataSchema = v.union([
  DeliveryIssueWithDataSchema,
  TransformationIssueWithDataSchema,
])

export type IssueWithDataSchema = v.InferOutput<typeof IssueWithDataSchema>

export const IssueWithDataPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(IssueWithDataSchema),
  }),
)

export type IssueWithDataPaginatedResultSchema = v.InferOutput<
  typeof IssueWithDataPaginatedResultSchema
>

export const IssueCountSchema = v.strictObject({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of issues'),
    v.metadata({ examples: [5] }),
  ),
})

export type IssueCountSchema = v.InferOutput<typeof IssueCountSchema>

export const DeliveryIssueSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('Issue ID'),
      v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    status: IssueStatusSchema,
    opened_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was last opened'),
    ),
    first_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was first opened'),
    ),
    last_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue last occured'),
    ),
    last_updated_by: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
    ),
    dismissed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue was dismissed'),
      ),
    ),
    auto_resolved_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: v.optional(v.nullable(v.string())),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO timestamp for when the issue was last updated'),
    ),
    created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
    type: v.literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
  }),
  v.description('Delivery issue'),
)

export type DeliveryIssueSchema = v.InferOutput<typeof DeliveryIssueSchema>

export const TransformationIssueSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('Issue ID'),
      v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    status: IssueStatusSchema,
    opened_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was last opened'),
    ),
    first_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue was first opened'),
    ),
    last_seen_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue last occured'),
    ),
    last_updated_by: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
    ),
    dismissed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue was dismissed'),
      ),
    ),
    auto_resolved_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: v.optional(v.nullable(v.string())),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO timestamp for when the issue was last updated'),
    ),
    created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
    type: v.literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
  }),
  v.description('Transformation issue'),
)

export type TransformationIssueSchema = v.InferOutput<typeof TransformationIssueSchema>

export const IssueSchema = v.pipe(
  v.union([DeliveryIssueSchema, TransformationIssueSchema]),
  v.description('Issue'),
)

export type IssueSchema = v.InferOutput<typeof IssueSchema>

export const RequestRejectionCauseSchema = v.picklist([
  'SOURCE_DISABLED',
  'NO_CONNECTION',
  'VERIFICATION_FAILED',
  'UNSUPPORTED_HTTP_METHOD',
  'UNSUPPORTED_CONTENT_TYPE',
  'UNPARSABLE_JSON',
  'PAYLOAD_TOO_LARGE',
  'INGESTION_FATAL',
  'UNKNOWN',
])

export type RequestRejectionCauseSchema = v.InferOutput<typeof RequestRejectionCauseSchema>

export const RequestSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the request')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  verified: v.pipe(
    v.nullable(v.boolean()),
    v.description('Whether or not the request was verified when received'),
  ),
  original_event_data_id: v.pipe(v.nullable(v.string()), v.description('ID of the request data')),
  rejection_cause: RequestRejectionCauseSchema,
  ingest_priority: v.pipe(
    v.nullable(v.picklist(['NORMAL', 'LOW'])),
    v.description('The priority attributed to the request when received'),
  ),
  ingested_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The time the request was originally received'),
  ),
  source_id: v.pipe(v.string(), v.description('ID of the associated source')),
  events_count: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The count of events created from this request (CLI events not included)'),
  ),
  cli_events_count: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The count of CLI events created from this request'),
  ),
  ignored_count: v.nullable(v.pipe(v.number(), v.integer())),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the event was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('\tDate the event was created'),
  ),
  data: v.optional(ShortEventDataSchema),
})

export type RequestSchema = v.InferOutput<typeof RequestSchema>

export const RequestPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(RequestSchema),
  }),
)

export type RequestPaginatedResultSchema = v.InferOutput<typeof RequestPaginatedResultSchema>

export const RetryRequestSchema = v.strictObject({
  request: RequestSchema,
  events: v.optional(v.nullable(v.array(EventSchema))),
})

export type RetryRequestSchema = v.InferOutput<typeof RetryRequestSchema>

export const IgnoredEventCauseSchema = v.picklist([
  'DISABLED',
  'FILTERED',
  'TRANSFORMATION_FAILED',
  'CLI_DISCONNECTED',
])

export type IgnoredEventCauseSchema = v.InferOutput<typeof IgnoredEventCauseSchema>

export const FilteredMetaSchema = v.array(v.picklist(['body', 'headers', 'path', 'query']))

export type FilteredMetaSchema = v.InferOutput<typeof FilteredMetaSchema>

export const TransformationFailedMetaSchema = v.strictObject({ transformation_id: v.string() })

export type TransformationFailedMetaSchema = v.InferOutput<typeof TransformationFailedMetaSchema>

export const IgnoredEventSchema = v.strictObject({
  id: v.string(),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  webhook_id: v.string(),
  cause: IgnoredEventCauseSchema,
  request_id: v.string(),
  meta: v.optional(v.nullable(v.union([FilteredMetaSchema, TransformationFailedMetaSchema]))),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type IgnoredEventSchema = v.InferOutput<typeof IgnoredEventSchema>

export const IgnoredEventPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(IgnoredEventSchema),
  }),
)

export type IgnoredEventPaginatedResultSchema = v.InferOutput<
  typeof IgnoredEventPaginatedResultSchema
>

export const VerificationHMACConfigsSchema = v.pipe(
  v.strictObject({
    webhook_secret_key: v.string(),
    algorithm: HMACAlgorithmsSchema,
    header_key: v.string(),
    encoding: v.picklist(['base64', 'base64url', 'hex']),
  }),
  v.description(
    'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationHMACConfigsSchema = v.InferOutput<typeof VerificationHMACConfigsSchema>

export const VerificationHMACSchema = v.strictObject({
  type: v.picklist(['hmac', 'HMAC']),
  configs: v.optional(VerificationHMACConfigsSchema),
})

export type VerificationHMACSchema = v.InferOutput<typeof VerificationHMACSchema>

export const VerificationBasicAuthConfigsSchema = v.pipe(
  v.strictObject({ username: v.string(), password: v.string() }),
  v.description(
    'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationBasicAuthConfigsSchema = v.InferOutput<
  typeof VerificationBasicAuthConfigsSchema
>

export const VerificationBasicAuthSchema = v.strictObject({
  type: v.picklist(['basic_auth', 'BASIC_AUTH']),
  configs: v.optional(VerificationBasicAuthConfigsSchema),
})

export type VerificationBasicAuthSchema = v.InferOutput<typeof VerificationBasicAuthSchema>

export const VerificationAPIKeyConfigsSchema = v.pipe(
  v.strictObject({ header_key: v.string(), api_key: v.string() }),
  v.description(
    'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationAPIKeyConfigsSchema = v.InferOutput<typeof VerificationAPIKeyConfigsSchema>

export const VerificationAPIKeySchema = v.strictObject({
  type: v.picklist(['api_key', 'API_KEY']),
  configs: v.optional(VerificationAPIKeyConfigsSchema),
})

export type VerificationAPIKeySchema = v.InferOutput<typeof VerificationAPIKeySchema>

export const VerificationBridgeConfigsSchema = v.pipe(
  v.strictObject({ public_key: v.string() }),
  v.description(
    'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationBridgeConfigsSchema = v.InferOutput<typeof VerificationBridgeConfigsSchema>

export const VerificationBridgeSchema = v.strictObject({
  type: v.picklist(['bridge', 'BRIDGE']),
  configs: v.optional(VerificationBridgeConfigsSchema),
})

export type VerificationBridgeSchema = v.InferOutput<typeof VerificationBridgeSchema>

export const VerificationCloudSignalConfigsSchema = v.pipe(
  v.strictObject({ api_key: v.string() }),
  v.description(
    'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationCloudSignalConfigsSchema = v.InferOutput<
  typeof VerificationCloudSignalConfigsSchema
>

export const VerificationCloudSignalSchema = v.strictObject({
  type: v.picklist(['cloudsignal', 'CLOUDSIGNAL']),
  configs: v.optional(VerificationCloudSignalConfigsSchema),
})

export type VerificationCloudSignalSchema = v.InferOutput<typeof VerificationCloudSignalSchema>

export const VerificationCourierConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationCourierConfigsSchema = v.InferOutput<
  typeof VerificationCourierConfigsSchema
>

export const VerificationCourierSchema = v.strictObject({
  type: v.picklist(['courier', 'COURIER']),
  configs: v.optional(VerificationCourierConfigsSchema),
})

export type VerificationCourierSchema = v.InferOutput<typeof VerificationCourierSchema>

export const VerificationFrontAppConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationFrontAppConfigsSchema = v.InferOutput<
  typeof VerificationFrontAppConfigsSchema
>

export const VerificationFrontAppSchema = v.strictObject({
  type: v.picklist(['frontapp', 'FRONTAPP']),
  configs: v.optional(VerificationFrontAppConfigsSchema),
})

export type VerificationFrontAppSchema = v.InferOutput<typeof VerificationFrontAppSchema>

export const VerificationTwitterConfigsSchema = v.pipe(
  v.strictObject({ api_key: v.string() }),
  v.description(
    'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTwitterConfigsSchema = v.InferOutput<
  typeof VerificationTwitterConfigsSchema
>

export const VerificationTwitterSchema = v.strictObject({
  type: v.picklist(['twitter', 'TWITTER']),
  configs: v.optional(VerificationTwitterConfigsSchema),
})

export type VerificationTwitterSchema = v.InferOutput<typeof VerificationTwitterSchema>

export const VerificationStripeConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationStripeConfigsSchema = v.InferOutput<typeof VerificationStripeConfigsSchema>

export const VerificationStripeSchema = v.strictObject({
  type: v.picklist(['stripe', 'STRIPE']),
  configs: v.optional(VerificationStripeConfigsSchema),
})

export type VerificationStripeSchema = v.InferOutput<typeof VerificationStripeSchema>

export const VerificationRechargeConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationRechargeConfigsSchema = v.InferOutput<
  typeof VerificationRechargeConfigsSchema
>

export const VerificationRechargeSchema = v.strictObject({
  type: v.picklist(['recharge', 'RECHARGE']),
  configs: v.optional(VerificationRechargeConfigsSchema),
})

export type VerificationRechargeSchema = v.InferOutput<typeof VerificationRechargeSchema>

export const VerificationTwilioConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTwilioConfigsSchema = v.InferOutput<typeof VerificationTwilioConfigsSchema>

export const VerificationTwilioSchema = v.strictObject({
  type: v.picklist(['twilio', 'TWILIO']),
  configs: v.optional(VerificationTwilioConfigsSchema),
})

export type VerificationTwilioSchema = v.InferOutput<typeof VerificationTwilioSchema>

export const VerificationGitHubConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationGitHubConfigsSchema = v.InferOutput<typeof VerificationGitHubConfigsSchema>

export const VerificationGitHubSchema = v.strictObject({
  type: v.picklist(['github', 'GITHUB']),
  configs: v.optional(VerificationGitHubConfigsSchema),
})

export type VerificationGitHubSchema = v.InferOutput<typeof VerificationGitHubSchema>

export const VerificationShopifyConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationShopifyConfigsSchema = v.InferOutput<
  typeof VerificationShopifyConfigsSchema
>

export const VerificationShopifySchema = v.strictObject({
  type: v.picklist(['shopify', 'SHOPIFY']),
  configs: v.optional(VerificationShopifyConfigsSchema),
})

export type VerificationShopifySchema = v.InferOutput<typeof VerificationShopifySchema>

export const VerificationPostmarkConfigsSchema = v.pipe(
  v.strictObject({ username: v.string(), password: v.string() }),
  v.description(
    'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPostmarkConfigsSchema = v.InferOutput<
  typeof VerificationPostmarkConfigsSchema
>

export const VerificationPostmarkSchema = v.strictObject({
  type: v.picklist(['postmark', 'POSTMARK']),
  configs: v.optional(VerificationPostmarkConfigsSchema),
})

export type VerificationPostmarkSchema = v.InferOutput<typeof VerificationPostmarkSchema>

export const VerificationTypeformConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTypeformConfigsSchema = v.InferOutput<
  typeof VerificationTypeformConfigsSchema
>

export const VerificationTypeformSchema = v.strictObject({
  type: v.picklist(['typeform', 'TYPEFORM']),
  configs: v.optional(VerificationTypeformConfigsSchema),
})

export type VerificationTypeformSchema = v.InferOutput<typeof VerificationTypeformSchema>

export const VerificationXeroConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationXeroConfigsSchema = v.InferOutput<typeof VerificationXeroConfigsSchema>

export const VerificationXeroSchema = v.strictObject({
  type: v.picklist(['xero', 'XERO']),
  configs: v.optional(VerificationXeroConfigsSchema),
})

export type VerificationXeroSchema = v.InferOutput<typeof VerificationXeroSchema>

export const VerificationSvixConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSvixConfigsSchema = v.InferOutput<typeof VerificationSvixConfigsSchema>

export const VerificationSvixSchema = v.strictObject({
  type: v.picklist(['svix', 'SVIX']),
  configs: v.optional(VerificationSvixConfigsSchema),
})

export type VerificationSvixSchema = v.InferOutput<typeof VerificationSvixSchema>

export const VerificationZoomConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationZoomConfigsSchema = v.InferOutput<typeof VerificationZoomConfigsSchema>

export const VerificationZoomSchema = v.strictObject({
  type: v.picklist(['zoom', 'ZOOM']),
  configs: v.optional(VerificationZoomConfigsSchema),
})

export type VerificationZoomSchema = v.InferOutput<typeof VerificationZoomSchema>

export const VerificationAkeneoConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationAkeneoConfigsSchema = v.InferOutput<typeof VerificationAkeneoConfigsSchema>

export const VerificationAkeneoSchema = v.strictObject({
  type: v.picklist(['akeneo', 'AKENEO']),
  configs: v.optional(VerificationAkeneoConfigsSchema),
})

export type VerificationAkeneoSchema = v.InferOutput<typeof VerificationAkeneoSchema>

export const VerificationAdyenConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationAdyenConfigsSchema = v.InferOutput<typeof VerificationAdyenConfigsSchema>

export const VerificationAdyenSchema = v.strictObject({
  type: v.picklist(['adyen', 'ADYEN']),
  configs: v.optional(VerificationAdyenConfigsSchema),
})

export type VerificationAdyenSchema = v.InferOutput<typeof VerificationAdyenSchema>

export const VerificationGitLabConfigsSchema = v.pipe(
  v.strictObject({ api_key: v.string() }),
  v.description(
    'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationGitLabConfigsSchema = v.InferOutput<typeof VerificationGitLabConfigsSchema>

export const VerificationGitLabSchema = v.strictObject({
  type: v.picklist(['gitlab', 'GITLAB']),
  configs: v.optional(VerificationGitLabConfigsSchema),
})

export type VerificationGitLabSchema = v.InferOutput<typeof VerificationGitLabSchema>

export const VerificationPropertyFinderConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPropertyFinderConfigsSchema = v.InferOutput<
  typeof VerificationPropertyFinderConfigsSchema
>

export const VerificationPropertyFinderSchema = v.strictObject({
  type: v.picklist(['property-finder', 'PROPERTY-FINDER']),
  configs: v.optional(VerificationPropertyFinderConfigsSchema),
})

export type VerificationPropertyFinderSchema = v.InferOutput<
  typeof VerificationPropertyFinderSchema
>

export const VerificationWooCommerceConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationWooCommerceConfigsSchema = v.InferOutput<
  typeof VerificationWooCommerceConfigsSchema
>

export const VerificationWooCommerceSchema = v.strictObject({
  type: v.picklist(['woocommerce', 'WOOCOMMERCE']),
  configs: v.optional(VerificationWooCommerceConfigsSchema),
})

export type VerificationWooCommerceSchema = v.InferOutput<typeof VerificationWooCommerceSchema>

export const VerificationOuraConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationOuraConfigsSchema = v.InferOutput<typeof VerificationOuraConfigsSchema>

export const VerificationOuraSchema = v.strictObject({
  type: v.picklist(['oura', 'OURA']),
  configs: v.optional(VerificationOuraConfigsSchema),
})

export type VerificationOuraSchema = v.InferOutput<typeof VerificationOuraSchema>

export const VerificationCommercelayerConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationCommercelayerConfigsSchema = v.InferOutput<
  typeof VerificationCommercelayerConfigsSchema
>

export const VerificationCommercelayerSchema = v.strictObject({
  type: v.picklist(['commercelayer', 'COMMERCELAYER']),
  configs: v.optional(VerificationCommercelayerConfigsSchema),
})

export type VerificationCommercelayerSchema = v.InferOutput<typeof VerificationCommercelayerSchema>

export const VerificationHubspotConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationHubspotConfigsSchema = v.InferOutput<
  typeof VerificationHubspotConfigsSchema
>

export const VerificationHubspotSchema = v.strictObject({
  type: v.picklist(['hubspot', 'HUBSPOT']),
  configs: v.optional(VerificationHubspotConfigsSchema),
})

export type VerificationHubspotSchema = v.InferOutput<typeof VerificationHubspotSchema>

export const VerificationMailgunConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationMailgunConfigsSchema = v.InferOutput<
  typeof VerificationMailgunConfigsSchema
>

export const VerificationMailgunSchema = v.strictObject({
  type: v.picklist(['mailgun', 'MAILGUN']),
  configs: v.optional(VerificationMailgunConfigsSchema),
})

export type VerificationMailgunSchema = v.InferOutput<typeof VerificationMailgunSchema>

export const VerificationPersonaConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPersonaConfigsSchema = v.InferOutput<
  typeof VerificationPersonaConfigsSchema
>

export const VerificationPersonaSchema = v.strictObject({
  type: v.picklist(['persona', 'PERSONA']),
  configs: v.optional(VerificationPersonaConfigsSchema),
})

export type VerificationPersonaSchema = v.InferOutput<typeof VerificationPersonaSchema>

export const VerificationPipedriveConfigsSchema = v.pipe(
  v.strictObject({ username: v.string(), password: v.string() }),
  v.description(
    'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPipedriveConfigsSchema = v.InferOutput<
  typeof VerificationPipedriveConfigsSchema
>

export const VerificationPipedriveSchema = v.strictObject({
  type: v.picklist(['pipedrive', 'PIPEDRIVE']),
  configs: v.optional(VerificationPipedriveConfigsSchema),
})

export type VerificationPipedriveSchema = v.InferOutput<typeof VerificationPipedriveSchema>

export const VerificationSendGridConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSendGridConfigsSchema = v.InferOutput<
  typeof VerificationSendGridConfigsSchema
>

export const VerificationSendGridSchema = v.strictObject({
  type: v.picklist(['sendgrid', 'SENDGRID']),
  configs: v.optional(VerificationSendGridConfigsSchema),
})

export type VerificationSendGridSchema = v.InferOutput<typeof VerificationSendGridSchema>

export const VerificationWorkOSConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationWorkOSConfigsSchema = v.InferOutput<typeof VerificationWorkOSConfigsSchema>

export const VerificationWorkOSSchema = v.strictObject({
  type: v.picklist(['workos', 'WORKOS']),
  configs: v.optional(VerificationWorkOSConfigsSchema),
})

export type VerificationWorkOSSchema = v.InferOutput<typeof VerificationWorkOSSchema>

export const VerificationSyncteraConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSyncteraConfigsSchema = v.InferOutput<
  typeof VerificationSyncteraConfigsSchema
>

export const VerificationSyncteraSchema = v.strictObject({
  type: v.picklist(['synctera', 'SYNCTERA']),
  configs: v.optional(VerificationSyncteraConfigsSchema),
})

export type VerificationSyncteraSchema = v.InferOutput<typeof VerificationSyncteraSchema>

export const VerificationAWSSNSConfigsSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.description(
    'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationAWSSNSConfigsSchema = v.InferOutput<typeof VerificationAWSSNSConfigsSchema>

export const VerificationAWSSNSSchema = v.strictObject({
  type: v.picklist(['aws_sns', 'AWS_SNS']),
  configs: v.optional(VerificationAWSSNSConfigsSchema),
})

export type VerificationAWSSNSSchema = v.InferOutput<typeof VerificationAWSSNSSchema>

export const Verification3dEyeConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  ),
)

export type Verification3dEyeConfigsSchema = v.InferOutput<typeof Verification3dEyeConfigsSchema>

export const Verification3dEyeSchema = v.strictObject({
  type: v.picklist(['three_d_eye', 'THREE_D_EYE']),
  configs: v.optional(Verification3dEyeConfigsSchema),
})

export type Verification3dEyeSchema = v.InferOutput<typeof Verification3dEyeSchema>

export const VerificationTwitchConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTwitchConfigsSchema = v.InferOutput<typeof VerificationTwitchConfigsSchema>

export const VerificationTwitchSchema = v.strictObject({
  type: v.picklist(['twitch', 'TWITCH']),
  configs: v.optional(VerificationTwitchConfigsSchema),
})

export type VerificationTwitchSchema = v.InferOutput<typeof VerificationTwitchSchema>

export const VerificationEnodeConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationEnodeConfigsSchema = v.InferOutput<typeof VerificationEnodeConfigsSchema>

export const VerificationEnodeSchema = v.strictObject({
  type: v.picklist(['enode', 'ENODE']),
  configs: v.optional(VerificationEnodeConfigsSchema),
})

export type VerificationEnodeSchema = v.InferOutput<typeof VerificationEnodeSchema>

export const VerificationFavroConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationFavroConfigsSchema = v.InferOutput<typeof VerificationFavroConfigsSchema>

export const VerificationFavroSchema = v.strictObject({
  type: v.picklist(['favro', 'FAVRO']),
  configs: v.optional(VerificationFavroConfigsSchema),
})

export type VerificationFavroSchema = v.InferOutput<typeof VerificationFavroSchema>

export const VerificationLinearConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationLinearConfigsSchema = v.InferOutput<typeof VerificationLinearConfigsSchema>

export const VerificationLinearSchema = v.strictObject({
  type: v.picklist(['linear', 'LINEAR']),
  configs: v.optional(VerificationLinearConfigsSchema),
})

export type VerificationLinearSchema = v.InferOutput<typeof VerificationLinearSchema>

export const VerificationShoplineConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationShoplineConfigsSchema = v.InferOutput<
  typeof VerificationShoplineConfigsSchema
>

export const VerificationShoplineSchema = v.strictObject({
  type: v.picklist(['shopline', 'SHOPLINE']),
  configs: v.optional(VerificationShoplineConfigsSchema),
})

export type VerificationShoplineSchema = v.InferOutput<typeof VerificationShoplineSchema>

export const VerificationWixConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationWixConfigsSchema = v.InferOutput<typeof VerificationWixConfigsSchema>

export const VerificationWixSchema = v.strictObject({
  type: v.picklist(['wix', 'WIX']),
  configs: v.optional(VerificationWixConfigsSchema),
})

export type VerificationWixSchema = v.InferOutput<typeof VerificationWixSchema>

export const VerificationNMIPaymentGatewayConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationNMIPaymentGatewayConfigsSchema = v.InferOutput<
  typeof VerificationNMIPaymentGatewayConfigsSchema
>

export const VerificationNMIPaymentGatewaySchema = v.strictObject({
  type: v.picklist(['nmi', 'NMI']),
  configs: v.optional(VerificationNMIPaymentGatewayConfigsSchema),
})

export type VerificationNMIPaymentGatewaySchema = v.InferOutput<
  typeof VerificationNMIPaymentGatewaySchema
>

export const VerificationOrbConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationOrbConfigsSchema = v.InferOutput<typeof VerificationOrbConfigsSchema>

export const VerificationOrbSchema = v.strictObject({
  type: v.picklist(['orb', 'ORB']),
  configs: v.optional(VerificationOrbConfigsSchema),
})

export type VerificationOrbSchema = v.InferOutput<typeof VerificationOrbSchema>

export const VerificationPylonConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPylonConfigsSchema = v.InferOutput<typeof VerificationPylonConfigsSchema>

export const VerificationPylonSchema = v.strictObject({
  type: v.picklist(['pylon', 'PYLON']),
  configs: v.optional(VerificationPylonConfigsSchema),
})

export type VerificationPylonSchema = v.InferOutput<typeof VerificationPylonSchema>

export const VerificationRepayConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationRepayConfigsSchema = v.InferOutput<typeof VerificationRepayConfigsSchema>

export const VerificationRepaySchema = v.strictObject({
  type: v.picklist(['repay', 'REPAY']),
  configs: v.optional(VerificationRepayConfigsSchema),
})

export type VerificationRepaySchema = v.InferOutput<typeof VerificationRepaySchema>

export const VerificationSquareConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSquareConfigsSchema = v.InferOutput<typeof VerificationSquareConfigsSchema>

export const VerificationSquareSchema = v.strictObject({
  type: v.picklist(['square', 'SQUARE']),
  configs: v.optional(VerificationSquareConfigsSchema),
})

export type VerificationSquareSchema = v.InferOutput<typeof VerificationSquareSchema>

export const VerificationSolidGateConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSolidGateConfigsSchema = v.InferOutput<
  typeof VerificationSolidGateConfigsSchema
>

export const VerificationSolidGateSchema = v.strictObject({
  type: v.picklist(['solidgate', 'SOLIDGATE']),
  configs: v.optional(VerificationSolidGateConfigsSchema),
})

export type VerificationSolidGateSchema = v.InferOutput<typeof VerificationSolidGateSchema>

export const VerificationTrelloConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTrelloConfigsSchema = v.InferOutput<typeof VerificationTrelloConfigsSchema>

export const VerificationTrelloSchema = v.strictObject({
  type: v.picklist(['trello', 'TRELLO']),
  configs: v.optional(VerificationTrelloConfigsSchema),
})

export type VerificationTrelloSchema = v.InferOutput<typeof VerificationTrelloSchema>

export const VerificationSanityConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSanityConfigsSchema = v.InferOutput<typeof VerificationSanityConfigsSchema>

export const VerificationSanitySchema = v.strictObject({
  type: v.picklist(['sanity', 'SANITY']),
  configs: v.optional(VerificationSanityConfigsSchema),
})

export type VerificationSanitySchema = v.InferOutput<typeof VerificationSanitySchema>

export const VerificationEbayConfigsSchema = v.pipe(
  v.strictObject({
    environment: v.string(),
    client_id: v.string(),
    client_secret: v.string(),
    dev_id: v.string(),
    verification_token: v.string(),
  }),
  v.description(
    'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationEbayConfigsSchema = v.InferOutput<typeof VerificationEbayConfigsSchema>

export const VerificationEbaySchema = v.strictObject({
  type: v.picklist(['ebay', 'EBAY']),
  configs: v.optional(VerificationEbayConfigsSchema),
})

export type VerificationEbaySchema = v.InferOutput<typeof VerificationEbaySchema>

export const VerificationTelnyxConfigsSchema = v.pipe(
  v.strictObject({ public_key: v.string() }),
  v.description(
    'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTelnyxConfigsSchema = v.InferOutput<typeof VerificationTelnyxConfigsSchema>

export const VerificationTelnyxSchema = v.strictObject({
  type: v.picklist(['telnyx', 'TELNYX']),
  configs: v.optional(VerificationTelnyxConfigsSchema),
})

export type VerificationTelnyxSchema = v.InferOutput<typeof VerificationTelnyxSchema>

export const VerificationDiscordConfigsSchema = v.pipe(
  v.strictObject({ public_key: v.string() }),
  v.description(
    'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationDiscordConfigsSchema = v.InferOutput<
  typeof VerificationDiscordConfigsSchema
>

export const VerificationDiscordSchema = v.strictObject({
  type: v.picklist(['discord', 'DISCORD']),
  configs: v.optional(VerificationDiscordConfigsSchema),
})

export type VerificationDiscordSchema = v.InferOutput<typeof VerificationDiscordSchema>

export const VerificationTokenIOConfigsSchema = v.pipe(
  v.strictObject({ public_key: v.string() }),
  v.description(
    'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTokenIOConfigsSchema = v.InferOutput<
  typeof VerificationTokenIOConfigsSchema
>

export const VerificationTokenIOSchema = v.strictObject({
  type: v.picklist(['tokenio', 'TOKENIO']),
  configs: v.optional(VerificationTokenIOConfigsSchema),
})

export type VerificationTokenIOSchema = v.InferOutput<typeof VerificationTokenIOSchema>

export const VerificationFiservConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationFiservConfigsSchema = v.InferOutput<typeof VerificationFiservConfigsSchema>

export const VerificationFiservSchema = v.strictObject({
  type: v.picklist(['fiserv', 'FISERV']),
  configs: v.optional(VerificationFiservConfigsSchema),
})

export type VerificationFiservSchema = v.InferOutput<typeof VerificationFiservSchema>

export const VerificationBondsmithConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationBondsmithConfigsSchema = v.InferOutput<
  typeof VerificationBondsmithConfigsSchema
>

export const VerificationBondsmithSchema = v.strictObject({
  type: v.picklist(['bondsmith', 'BONDSMITH']),
  configs: v.optional(VerificationBondsmithConfigsSchema),
})

export type VerificationBondsmithSchema = v.InferOutput<typeof VerificationBondsmithSchema>

export const VerificationVercelLogDrainsConfigsSchema = v.pipe(
  v.strictObject({
    webhook_secret_key: v.optional(v.nullable(v.string())),
    vercel_log_drains_secret: v.string(),
  }),
  v.description(
    'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationVercelLogDrainsConfigsSchema = v.InferOutput<
  typeof VerificationVercelLogDrainsConfigsSchema
>

export const VerificationVercelLogDrainsSchema = v.strictObject({
  type: v.picklist(['vercel_log_drains', 'VERCEL_LOG_DRAINS']),
  configs: v.optional(VerificationVercelLogDrainsConfigsSchema),
})

export type VerificationVercelLogDrainsSchema = v.InferOutput<
  typeof VerificationVercelLogDrainsSchema
>

export const VerificationVercelConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationVercelConfigsSchema = v.InferOutput<typeof VerificationVercelConfigsSchema>

export const VerificationVercelSchema = v.strictObject({
  type: v.picklist(['vercel', 'VERCEL']),
  configs: v.optional(VerificationVercelConfigsSchema),
})

export type VerificationVercelSchema = v.InferOutput<typeof VerificationVercelSchema>

export const VerificationTebexConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTebexConfigsSchema = v.InferOutput<typeof VerificationTebexConfigsSchema>

export const VerificationTebexSchema = v.strictObject({
  type: v.picklist(['tebex', 'TEBEX']),
  configs: v.optional(VerificationTebexConfigsSchema),
})

export type VerificationTebexSchema = v.InferOutput<typeof VerificationTebexSchema>

export const VerificationSlackConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationSlackConfigsSchema = v.InferOutput<typeof VerificationSlackConfigsSchema>

export const VerificationSlackSchema = v.strictObject({
  type: v.picklist(['slack', 'SLACK']),
  configs: v.optional(VerificationSlackConfigsSchema),
})

export type VerificationSlackSchema = v.InferOutput<typeof VerificationSlackSchema>

export const VerificationRazorpayConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationRazorpayConfigsSchema = v.InferOutput<
  typeof VerificationRazorpayConfigsSchema
>

export const VerificationRazorpaySchema = v.strictObject({
  type: v.picklist(['razorpay', 'RAZORPAY']),
  configs: v.optional(VerificationRazorpayConfigsSchema),
})

export type VerificationRazorpaySchema = v.InferOutput<typeof VerificationRazorpaySchema>

export const VerificationMailchimpConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationMailchimpConfigsSchema = v.InferOutput<
  typeof VerificationMailchimpConfigsSchema
>

export const VerificationMailchimpSchema = v.strictObject({
  type: v.picklist(['mailchimp', 'MAILCHIMP']),
  configs: v.optional(VerificationMailchimpConfigsSchema),
})

export type VerificationMailchimpSchema = v.InferOutput<typeof VerificationMailchimpSchema>

export const VerificationPaddleConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPaddleConfigsSchema = v.InferOutput<typeof VerificationPaddleConfigsSchema>

export const VerificationPaddleSchema = v.strictObject({
  type: v.picklist(['paddle', 'PADDLE']),
  configs: v.optional(VerificationPaddleConfigsSchema),
})

export type VerificationPaddleSchema = v.InferOutput<typeof VerificationPaddleSchema>

export const VerificationPaypalConfigsSchema = v.pipe(
  v.strictObject({ webhook_id: v.string() }),
  v.description(
    'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPaypalConfigsSchema = v.InferOutput<typeof VerificationPaypalConfigsSchema>

export const VerificationPaypalSchema = v.strictObject({
  type: v.picklist(['paypal', 'PAYPAL']),
  configs: v.optional(VerificationPaypalConfigsSchema),
})

export type VerificationPaypalSchema = v.InferOutput<typeof VerificationPaypalSchema>

export const VerificationTreezorConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationTreezorConfigsSchema = v.InferOutput<
  typeof VerificationTreezorConfigsSchema
>

export const VerificationTreezorSchema = v.strictObject({
  type: v.picklist(['treezor', 'TREEZOR']),
  configs: v.optional(VerificationTreezorConfigsSchema),
})

export type VerificationTreezorSchema = v.InferOutput<typeof VerificationTreezorSchema>

export const VerificationPraxisConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.description(
    'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  ),
)

export type VerificationPraxisConfigsSchema = v.InferOutput<typeof VerificationPraxisConfigsSchema>

export const VerificationPraxisSchema = v.strictObject({
  type: v.picklist(['praxis', 'PRAXIS']),
  configs: v.optional(VerificationPraxisConfigsSchema),
})

export type VerificationPraxisSchema = v.InferOutput<typeof VerificationPraxisSchema>

export const VerificationConfigSchema = v.pipe(
  v.nullable(
    v.union([
      VerificationHMACSchema,
      VerificationBasicAuthSchema,
      VerificationAPIKeySchema,
      VerificationBridgeSchema,
      VerificationCloudSignalSchema,
      VerificationCourierSchema,
      VerificationFrontAppSchema,
      VerificationTwitterSchema,
      VerificationStripeSchema,
      VerificationRechargeSchema,
      VerificationTwilioSchema,
      VerificationGitHubSchema,
      VerificationShopifySchema,
      VerificationPostmarkSchema,
      VerificationTypeformSchema,
      VerificationXeroSchema,
      VerificationSvixSchema,
      VerificationZoomSchema,
      VerificationAkeneoSchema,
      VerificationAdyenSchema,
      VerificationGitLabSchema,
      VerificationPropertyFinderSchema,
      VerificationWooCommerceSchema,
      VerificationOuraSchema,
      VerificationCommercelayerSchema,
      VerificationHubspotSchema,
      VerificationMailgunSchema,
      VerificationPersonaSchema,
      VerificationPipedriveSchema,
      VerificationSendGridSchema,
      VerificationWorkOSSchema,
      VerificationSyncteraSchema,
      VerificationAWSSNSSchema,
      Verification3dEyeSchema,
      VerificationTwitchSchema,
      VerificationEnodeSchema,
      VerificationFavroSchema,
      VerificationLinearSchema,
      VerificationShoplineSchema,
      VerificationWixSchema,
      VerificationNMIPaymentGatewaySchema,
      VerificationOrbSchema,
      VerificationPylonSchema,
      VerificationRepaySchema,
      VerificationSquareSchema,
      VerificationSolidGateSchema,
      VerificationTrelloSchema,
      VerificationSanitySchema,
      VerificationEbaySchema,
      VerificationTelnyxSchema,
      VerificationDiscordSchema,
      VerificationTokenIOSchema,
      VerificationFiservSchema,
      VerificationBondsmithSchema,
      VerificationVercelLogDrainsSchema,
      VerificationVercelSchema,
      VerificationTebexSchema,
      VerificationSlackSchema,
      VerificationRazorpaySchema,
      VerificationMailchimpSchema,
      VerificationPaddleSchema,
      VerificationPaypalSchema,
      VerificationTreezorSchema,
      VerificationPraxisSchema,
    ]),
  ),
  v.description('The verification configs for the specified verification type'),
)

export type VerificationConfigSchema = v.InferOutput<typeof VerificationConfigSchema>

export const SourceAllowedHTTPMethodSchema = v.pipe(
  v.nullable(v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']))),
  v.description('List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.'),
)

export type SourceAllowedHTTPMethodSchema = v.InferOutput<typeof SourceAllowedHTTPMethodSchema>

export const SourceCustomResponseContentTypeSchema = v.pipe(
  v.picklist(['json', 'text', 'xml']),
  v.description('Content type of the custom response'),
)

export type SourceCustomResponseContentTypeSchema = v.InferOutput<
  typeof SourceCustomResponseContentTypeSchema
>

export const SourceCustomResponseSchema = v.pipe(
  v.nullable(
    v.strictObject({
      content_type: SourceCustomResponseContentTypeSchema,
      body: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description('Body of the custom response'),
      ),
    }),
  ),
  v.description('Custom response object'),
)

export type SourceCustomResponseSchema = v.InferOutput<typeof SourceCustomResponseSchema>

export const SourceSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the source')),
    name: v.pipe(v.string(), v.description('Name for the source')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Description of the source')),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("A unique URL that must be supplied to your webhook's provider"),
    ),
    verification: v.optional(VerificationConfigSchema),
    allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
    custom_response: v.optional(SourceCustomResponseSchema),
    disabled_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the source was disabled'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the source was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the source was created'),
    ),
  }),
  v.description('Associated [Source](#source-object) object'),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const SourcePaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(SourceSchema),
  }),
)

export type SourcePaginatedResultSchema = v.InferOutput<typeof SourcePaginatedResultSchema>

export const TopicsValueSchema = v.pipe(
  v.picklist(['issue.opened', 'issue.updated', 'deprecated.attempt-failed', 'event.successful']),
  v.description('Supported topics'),
)

export type TopicsValueSchema = v.InferOutput<typeof TopicsValueSchema>

export const ToggleWebhookNotificationsSchema = v.strictObject({
  enabled: v.boolean(),
  topics: v.optional(v.nullable(v.array(TopicsValueSchema))),
  source_id: v.string(),
})

export type ToggleWebhookNotificationsSchema = v.InferOutput<
  typeof ToggleWebhookNotificationsSchema
>

export const AddCustomHostnameSchema = v.strictObject({
  hostname: v.pipe(v.string(), v.description('The custom hostname to attach to the project')),
})

export type AddCustomHostnameSchema = v.InferOutput<typeof AddCustomHostnameSchema>

export const DeleteCustomDomainSchemaSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('The custom hostname ID')),
})

export type DeleteCustomDomainSchemaSchema = v.InferOutput<typeof DeleteCustomDomainSchemaSchema>

export const ListCustomDomainSchemaSchema = v.array(
  v.partial(
    v.strictObject({
      id: v.string(),
      hostname: v.string(),
      status: v.string(),
      ssl: v.partial(
        v.strictObject({
          id: v.string(),
          type: v.string(),
          method: v.string(),
          status: v.string(),
          txt_name: v.string(),
          txt_value: v.string(),
          validation_records: v.array(
            v.partial(
              v.strictObject({ status: v.string(), txt_name: v.string(), txt_value: v.string() }),
            ),
          ),
          dcv_delegation_records: v.array(
            v.partial(v.strictObject({ cname: v.string(), cname_target: v.string() })),
          ),
          settings: v.partial(v.strictObject({ min_tls_version: v.string() })),
          bundle_method: v.string(),
          wildcard: v.boolean(),
          certificate_authority: v.string(),
        }),
      ),
      verification_errors: v.array(v.string()),
      ownership_verification: v.partial(
        v.strictObject({ type: v.string(), name: v.string(), value: v.string() }),
      ),
      created_at: v.string(),
    }),
  ),
)

export type ListCustomDomainSchemaSchema = v.InferOutput<typeof ListCustomDomainSchemaSchema>

export const TransformationSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the transformation')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  name: v.pipe(v.string(), v.description('A unique, human-friendly name for the transformation')),
  code: v.pipe(v.string(), v.description('JavaScript code to be executed')),
  encrypted_env: v.optional(v.nullable(v.string())),
  iv: v.optional(v.nullable(v.string())),
  env: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.partial(v.looseObject({})),
          v.check((input) =>
            Object.values(input).every((value) => v.safeParse(v.string(), value).success),
          ),
        ),
      ),
      v.description('Key-value environment variables to be passed to the transformation'),
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the transformation was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the transformation was created'),
  ),
})

export type TransformationSchema = v.InferOutput<typeof TransformationSchema>

export const TransformationPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(TransformationSchema),
  }),
)

export type TransformationPaginatedResultSchema = v.InferOutput<
  typeof TransformationPaginatedResultSchema
>

export const TransformationExecutorOutputSchema = v.strictObject({
  request_id: v.optional(v.nullable(v.string())),
  transformation_id: v.optional(v.nullable(v.string())),
  execution_id: v.optional(v.nullable(v.string())),
  log_level: TransformationExecutionLogLevelSchema,
  request: v.optional(
    v.nullable(
      v.strictObject({
        headers: v.optional(
          v.nullable(
            v.union([
              v.string(),
              v.pipe(
                v.partial(v.looseObject({})),
                v.check((input) =>
                  Object.values(input).every(
                    (value) => v.safeParse(v.nullable(v.any()), value).success,
                  ),
                ),
              ),
            ]),
          ),
        ),
        path: v.string(),
        query: v.optional(
          v.nullable(v.union([v.nullable(v.partial(v.strictObject({}))), v.string()])),
        ),
        parsed_query: v.optional(
          v.nullable(v.union([v.nullable(v.string()), v.partial(v.strictObject({}))])),
        ),
        body: v.optional(
          v.nullable(v.union([v.nullable(v.string()), v.partial(v.strictObject({}))])),
        ),
      }),
    ),
  ),
  console: v.optional(v.nullable(v.array(ConsoleLineSchema))),
})

export type TransformationExecutorOutputSchema = v.InferOutput<
  typeof TransformationExecutorOutputSchema
>

export const TransformationExecutionPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(TransformationExecutionSchema),
  }),
)

export type TransformationExecutionPaginatedResultSchema = v.InferOutput<
  typeof TransformationExecutionPaginatedResultSchema
>

export const RetryStrategySchema = v.pipe(
  v.picklist(['linear', 'exponential']),
  v.description('Algorithm to use when calculating delay between retries'),
)

export type RetryStrategySchema = v.InferOutput<typeof RetryStrategySchema>

export const RetryRuleSchema = v.strictObject({
  type: v.pipe(v.literal('retry'), v.description('A retry rule must be of type `retry`')),
  strategy: RetryStrategySchema,
  interval: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Time in MS between each retry'),
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum number of retries to attempt'),
    ),
  ),
  response_status_codes: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^(?:([2-5]\d{2})-([2-5]\d{2})|([><=]{1,2})([2-5]\d{2})|!?([2-5]\d{2}))$/),
            ),
          ),
          v.minLength(1),
          v.maxLength(10),
        ),
      ),
      v.description(
        'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
      ),
    ),
  ),
})

export type RetryRuleSchema = v.InferOutput<typeof RetryRuleSchema>

export const FilterRulePropertySchema = v.pipe(
  v.nullable(
    v.union([
      v.nullable(v.string()),
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.nullable(v.boolean()),
      v.nullable(v.partial(v.looseObject({}))),
    ]),
  ),
  v.description('JSON using our filter syntax to filter on request headers'),
)

export type FilterRulePropertySchema = v.InferOutput<typeof FilterRulePropertySchema>

export const FilterRuleSchema = v.strictObject({
  type: v.pipe(v.literal('filter'), v.description('A filter rule must be of type `filter`')),
  headers: v.optional(FilterRulePropertySchema),
  body: v.optional(FilterRulePropertySchema),
  query: v.optional(FilterRulePropertySchema),
  path: v.optional(FilterRulePropertySchema),
})

export type FilterRuleSchema = v.InferOutput<typeof FilterRuleSchema>

export const TransformRuleSchema = v.strictObject({
  type: v.pipe(
    v.literal('transform'),
    v.description('A transformation rule must be of type `transformation`'),
  ),
  transformation_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'ID of the attached transformation object. Optional input, always set once the rule is defined',
      ),
    ),
  ),
  transformation: v.optional(
    v.pipe(
      v.strictObject({
        name: v.pipe(v.string(), v.description('The unique name of the transformation')),
        code: v.pipe(
          v.string(),
          v.description('A string representation of your JavaScript (ES6) code to run'),
        ),
        env: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.partial(v.looseObject({})),
                v.check((input) =>
                  Object.values(input).every((value) => v.safeParse(v.string(), value).success),
                ),
              ),
            ),
            v.description(
              'A key-value object of environment variables to encrypt and expose to your transformation code',
            ),
          ),
        ),
      }),
      v.description(
        'You can optionally define a new transformation while creating a transform rule',
      ),
    ),
  ),
})

export type TransformRuleSchema = v.InferOutput<typeof TransformRuleSchema>

export const DelayRuleSchema = v.strictObject({
  type: v.pipe(v.literal('delay'), v.description('A delay rule must be of type `delay`')),
  delay: v.pipe(v.pipe(v.number(), v.integer()), v.description('Delay to introduce in MS')),
})

export type DelayRuleSchema = v.InferOutput<typeof DelayRuleSchema>

export const RuleSchema = v.union([
  RetryRuleSchema,
  FilterRuleSchema,
  TransformRuleSchema,
  DelayRuleSchema,
])

export type RuleSchema = v.InferOutput<typeof RuleSchema>

export const ConnectionSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('ID of the connection')),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Unique name of the connection for this source'),
  ),
  full_name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Full name of the connection concatenated from source, connection and desitnation name',
    ),
  ),
  description: v.pipe(v.nullable(v.string()), v.description('Description of the connection')),
  team_id: v.pipe(v.string(), v.description('ID of the project')),
  destination: DestinationSchema,
  source: SourceSchema,
  rules: v.pipe(
    v.nullable(v.array(RuleSchema)),
    v.description('Array of rules configured on the connection'),
  ),
  disabled_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date the connection was disabled'),
  ),
  paused_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date the connection was paused'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the connection was last updated'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the connection was created'),
  ),
})

export type ConnectionSchema = v.InferOutput<typeof ConnectionSchema>

export const ConnectionPaginatedResultSchema = v.partial(
  v.strictObject({
    pagination: SeekPaginationSchema,
    count: v.pipe(v.number(), v.integer()),
    models: v.array(ConnectionSchema),
  }),
)

export type ConnectionPaginatedResultSchema = v.InferOutput<typeof ConnectionPaginatedResultSchema>
