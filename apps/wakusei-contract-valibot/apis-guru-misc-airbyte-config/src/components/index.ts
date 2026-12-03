import * as v from 'valibot'

export const ActorCatalogWithUpdatedAtSchema = v.pipe(
  v.partial(
    v.object({
      catalog: v.object({}),
      updatedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('A source actor catalog with the timestamp it was mostly recently updated'),
)

export type ActorCatalogWithUpdatedAtSchema = v.InferOutput<typeof ActorCatalogWithUpdatedAtSchema>

export const ResourceRequirementsSchema = v.pipe(
  v.partial(
    v.object({
      cpu_limit: v.string(),
      cpu_request: v.string(),
      memory_limit: v.string(),
      memory_request: v.string(),
    }),
  ),
  v.description('optional resource requirements to run workers (blank for unbounded allocations)'),
)

export type ResourceRequirementsSchema = v.InferOutput<typeof ResourceRequirementsSchema>

export const JobTypeSchema = v.pipe(
  v.picklist([
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ]),
  v.description('enum that describes the different types of jobs that the platform runs.'),
)

export type JobTypeSchema = v.InferOutput<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = v.pipe(
  v.strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema }),
  v.description(
    'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  ),
)

export type JobTypeResourceLimitSchema = v.InferOutput<typeof JobTypeResourceLimitSchema>

export const ActorDefinitionResourceRequirementsSchema = v.pipe(
  v.partial(
    v.strictObject({
      default: ResourceRequirementsSchema,
      jobSpecific: v.array(JobTypeResourceLimitSchema),
    }),
  ),
  v.description(
    'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  ),
)

export type ActorDefinitionResourceRequirementsSchema = v.InferOutput<
  typeof ActorDefinitionResourceRequirementsSchema
>

export const OAuthConfigurationSchema = v.pipe(
  v.any(),
  v.description(
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  ),
)

export type OAuthConfigurationSchema = v.InferOutput<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = v.partial(
  v.object({
    completeOAuthOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
      ),
    ),
    completeOAuthServerInputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
      ),
    ),
    completeOAuthServerOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
      ),
    ),
    oauthUserInputFromConnectorConfigSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
      ),
    ),
  }),
)

export type OAuthConfigSpecificationSchema = v.InferOutput<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = v.partial(
  v.object({
    authFlowType: v.picklist(['oauth2.0', 'oauth1.0']),
    oauthConfigSpecification: OAuthConfigSpecificationSchema,
    predicateKey: v.pipe(
      v.array(v.string()),
      v.description(
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      ),
    ),
    predicateValue: v.pipe(
      v.string(),
      v.description('Value of the predicate_key fields for the advanced auth to be applicable.'),
    ),
  }),
)

export type AdvancedAuthSchema = v.InferOutput<typeof AdvancedAuthSchema>

export const AirbyteArchiveSchema = v.pipe(
  v.file(),
  v.description('Tarball Archive (.tar.gz) of Airbyte Configuration and Database'),
)

export type AirbyteArchiveSchema = v.InferOutput<typeof AirbyteArchiveSchema>

export const DestinationSyncModeSchema = v.picklist(['append', 'overwrite', 'append_dedup'])

export type DestinationSyncModeSchema = v.InferOutput<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = v.pipe(
  v.partial(v.object({ fieldPath: v.array(v.string()) })),
  v.description(
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  ),
)

export type SelectedFieldInfoSchema = v.InferOutput<typeof SelectedFieldInfoSchema>

export const SyncModeSchema = v.picklist(['full_refresh', 'incremental'])

export type SyncModeSchema = v.InferOutput<typeof SyncModeSchema>

export const AirbyteStreamConfigurationSchema = v.pipe(
  v.strictObject({
    aliasName: v.optional(
      v.pipe(v.string(), v.description('Alias name to the stream to be used in the destination')),
    ),
    cursorField: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
        ),
      ),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    fieldSelectionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
        ),
      ),
    ),
    primaryKey: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
        ),
      ),
    ),
    selected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
        ),
      ),
    ),
    selectedFields: v.optional(
      v.pipe(
        v.array(SelectedFieldInfoSchema),
        v.description(
          'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
        ),
      ),
    ),
    suggested: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Does the connector suggest that this stream be enabled by default?'),
      ),
    ),
    syncMode: SyncModeSchema,
  }),
  v.description('the mutable part of the stream to configure the destination'),
)

export type AirbyteStreamConfigurationSchema = v.InferOutput<
  typeof AirbyteStreamConfigurationSchema
>

export const StreamJsonSchemaSchema = v.pipe(
  v.object({}),
  v.description('Stream schema using Json Schema specs.'),
)

export type StreamJsonSchemaSchema = v.InferOutput<typeof StreamJsonSchemaSchema>

export const AirbyteStreamSchema = v.pipe(
  v.pipe(
    v.strictObject({
      defaultCursorField: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
          ),
        ),
      ),
      jsonSchema: v.optional(StreamJsonSchemaSchema),
      name: v.pipe(v.string(), v.description("Stream's name.")),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
          ),
        ),
      ),
      sourceDefinedCursor: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
          ),
        ),
      ),
      sourceDefinedPrimaryKey: v.optional(
        v.pipe(
          v.array(v.array(v.string())),
          v.description(
            'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
          ),
        ),
      ),
      supportedSyncModes: v.optional(v.array(SyncModeSchema)),
    }),
    v.check((input) => ['json_schema'].every((key) => key in input)),
  ),
  v.description('the immutable schema defined by the source'),
)

export type AirbyteStreamSchema = v.InferOutput<typeof AirbyteStreamSchema>

export const AirbyteStreamAndConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({ config: AirbyteStreamConfigurationSchema, stream: AirbyteStreamSchema }),
  ),
  v.description(
    'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  ),
)

export type AirbyteStreamAndConfigurationSchema = v.InferOutput<
  typeof AirbyteStreamAndConfigurationSchema
>

export const AirbyteCatalogSchema = v.pipe(
  v.object({ streams: v.array(AirbyteStreamAndConfigurationSchema) }),
  v.description('describes the available schema (catalog).'),
)

export type AirbyteCatalogSchema = v.InferOutput<typeof AirbyteCatalogSchema>

export const AttemptFailureOriginSchema = v.pipe(
  v.picklist([
    'source',
    'destination',
    'replication',
    'persistence',
    'normalization',
    'dbt',
    'airbyte_platform',
    'unknown',
  ]),
  v.description(
    'Indicates where the error originated. If not set, the origin of error is not well known.',
  ),
)

export type AttemptFailureOriginSchema = v.InferOutput<typeof AttemptFailureOriginSchema>

export const AttemptFailureTypeSchema = v.pipe(
  v.picklist(['config_error', 'system_error', 'manual_cancellation', 'refresh_schema']),
  v.description(
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  ),
)

export type AttemptFailureTypeSchema = v.InferOutput<typeof AttemptFailureTypeSchema>

export const AttemptFailureReasonSchema = v.object({
  externalMessage: v.optional(v.string()),
  failureOrigin: v.optional(AttemptFailureOriginSchema),
  failureType: v.optional(AttemptFailureTypeSchema),
  internalMessage: v.optional(v.string()),
  retryable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      ),
    ),
  ),
  stacktrace: v.optional(v.string()),
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type AttemptFailureReasonSchema = v.InferOutput<typeof AttemptFailureReasonSchema>

export const AttemptFailureSummarySchema = v.object({
  failures: v.array(AttemptFailureReasonSchema),
  partialSuccess: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      ),
    ),
  ),
})

export type AttemptFailureSummarySchema = v.InferOutput<typeof AttemptFailureSummarySchema>

export const AttemptStatusSchema = v.picklist(['running', 'failed', 'succeeded'])

export type AttemptStatusSchema = v.InferOutput<typeof AttemptStatusSchema>

export const AttemptStatsSchema = v.partial(
  v.object({
    bytesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedRecords: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stateMessagesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AttemptStatsSchema = v.InferOutput<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = v.object({
  stats: AttemptStatsSchema,
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
})

export type AttemptStreamStatsSchema = v.InferOutput<typeof AttemptStreamStatsSchema>

export const AttemptReadSchema = v.object({
  bytesSynced: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  failureSummary: v.optional(AttemptFailureSummarySchema),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsSynced: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  status: AttemptStatusSchema,
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
  totalStats: v.optional(AttemptStatsSchema),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type AttemptReadSchema = v.InferOutput<typeof AttemptReadSchema>

export const LogReadSchema = v.object({ logLines: v.array(v.string()) })

export type LogReadSchema = v.InferOutput<typeof LogReadSchema>

export const AttemptInfoReadSchema = v.object({ attempt: AttemptReadSchema, logs: LogReadSchema })

export type AttemptInfoReadSchema = v.InferOutput<typeof AttemptInfoReadSchema>

export const AttemptNumberSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type AttemptNumberSchema = v.InferOutput<typeof AttemptNumberSchema>

export const AttemptNormalizationStatusReadSchema = v.partial(
  v.object({
    attemptNumber: AttemptNumberSchema,
    hasNormalizationFailed: v.boolean(),
    hasRecordsCommitted: v.boolean(),
    recordsCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AttemptNormalizationStatusReadSchema = v.InferOutput<
  typeof AttemptNormalizationStatusReadSchema
>

export const AttemptNormalizationStatusReadListSchema = v.partial(
  v.object({ attemptNormalizationStatuses: v.array(AttemptNormalizationStatusReadSchema) }),
)

export type AttemptNormalizationStatusReadListSchema = v.InferOutput<
  typeof AttemptNormalizationStatusReadListSchema
>

export const DestinationConfigurationSchema = v.pipe(
  v.any(),
  v.description(
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type DestinationConfigurationSchema = v.InferOutput<typeof DestinationConfigurationSchema>

export const SourceConfigurationSchema = v.pipe(
  v.any(),
  v.description(
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type SourceConfigurationSchema = v.InferOutput<typeof SourceConfigurationSchema>

export const ConnectionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectionIdSchema = v.InferOutput<typeof ConnectionIdSchema>

export const StateBlobSchema = v.object({})

export type StateBlobSchema = v.InferOutput<typeof StateBlobSchema>

export const StreamDescriptorSchema = v.object({
  name: v.string(),
  namespace: v.optional(v.string()),
})

export type StreamDescriptorSchema = v.InferOutput<typeof StreamDescriptorSchema>

export const StreamStateSchema = v.object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: v.optional(StateBlobSchema),
})

export type StreamStateSchema = v.InferOutput<typeof StreamStateSchema>

export const GlobalStateSchema = v.object({
  shared_state: v.optional(StateBlobSchema),
  streamStates: v.array(StreamStateSchema),
})

export type GlobalStateSchema = v.InferOutput<typeof GlobalStateSchema>

export const ConnectionStateTypeSchema = v.picklist(['global', 'stream', 'legacy', 'not_set'])

export type ConnectionStateTypeSchema = v.InferOutput<typeof ConnectionStateTypeSchema>

export const ConnectionStateSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    globalState: v.optional(GlobalStateSchema),
    state: v.optional(StateBlobSchema),
    stateType: ConnectionStateTypeSchema,
    streamState: v.optional(v.array(StreamStateSchema)),
  }),
  v.description(
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  ),
)

export type ConnectionStateSchema = v.InferOutput<typeof ConnectionStateSchema>

export const AttemptSyncConfigSchema = v.object({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  state: v.optional(ConnectionStateSchema),
})

export type AttemptSyncConfigSchema = v.InferOutput<typeof AttemptSyncConfigSchema>

export const OAuth2SpecificationSchema = v.pipe(
  v.object({
    oauthFlowInitParameters: v.pipe(
      v.array(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of strings denoting a pointer into the rootObject for where to find this property',
          ),
        ),
      ),
      v.description(
        "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
      ),
    ),
    oauthFlowOutputParameters: v.pipe(
      v.array(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of strings denoting a pointer into the rootObject for where to find this property',
          ),
        ),
      ),
      v.description(
        'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
      ),
    ),
    rootObject: v.pipe(
      v.array(v.any()),
      v.description(
        "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
      ),
      v.metadata({ examples: [['path', 1]] }),
    ),
  }),
  v.description("An object containing any metadata needed to describe this connector's Oauth flow"),
)

export type OAuth2SpecificationSchema = v.InferOutput<typeof OAuth2SpecificationSchema>

export const AuthSpecificationSchema = v.partial(
  v.object({ auth_type: v.literal('oauth2.0'), oauth2Specification: OAuth2SpecificationSchema }),
)

export type AuthSpecificationSchema = v.InferOutput<typeof AuthSpecificationSchema>

export const FieldSchemaSchema = v.pipe(
  v.object({}),
  v.description('JSONSchema representation of the field'),
)

export type FieldSchemaSchema = v.InferOutput<typeof FieldSchemaSchema>

export const FieldAddSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldAddSchema = v.InferOutput<typeof FieldAddSchema>

export const FieldNameSchema = v.pipe(
  v.array(v.string()),
  v.description('A field name is a list of strings that form the path to the field.'),
)

export type FieldNameSchema = v.InferOutput<typeof FieldNameSchema>

export const FieldRemoveSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldRemoveSchema = v.InferOutput<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = v.object({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdateSchema = v.InferOutput<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = v.pipe(
  v.object({
    addField: v.optional(FieldAddSchema),
    breaking: v.boolean(),
    fieldName: FieldNameSchema,
    removeField: v.optional(FieldRemoveSchema),
    transformType: v.picklist(['add_field', 'remove_field', 'update_field_schema']),
    updateFieldSchema: v.optional(FieldSchemaUpdateSchema),
  }),
  v.description('Describes the difference between two Streams.'),
)

export type FieldTransformSchema = v.InferOutput<typeof FieldTransformSchema>

export const StreamTransformSchema = v.object({
  streamDescriptor: StreamDescriptorSchema,
  transformType: v.picklist(['add_stream', 'remove_stream', 'update_stream']),
  updateStream: v.optional(
    v.pipe(
      v.array(FieldTransformSchema),
      v.description('list of field transformations. order does not matter.'),
    ),
  ),
})

export type StreamTransformSchema = v.InferOutput<typeof StreamTransformSchema>

export const CatalogDiffSchema = v.pipe(
  v.object({
    transforms: v.pipe(
      v.array(StreamTransformSchema),
      v.description('list of stream transformations. order does not matter.'),
    ),
  }),
  v.description('Describes the difference between two Airbyte catalogs.'),
)

export type CatalogDiffSchema = v.InferOutput<typeof CatalogDiffSchema>

export const JobConfigTypeSchema = v.picklist([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
])

export type JobConfigTypeSchema = v.InferOutput<typeof JobConfigTypeSchema>

export const SynchronousJobReadSchema = v.object({
  configId: v.optional(
    v.pipe(v.string(), v.description('only present if a config id was provided.')),
  ),
  configType: JobConfigTypeSchema,
  connectorConfigurationUpdated: v.optional(v.boolean(), false),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  logs: v.optional(LogReadSchema),
  succeeded: v.boolean(),
})

export type SynchronousJobReadSchema = v.InferOutput<typeof SynchronousJobReadSchema>

export const CheckConnectionReadSchema = v.object({
  jobInfo: SynchronousJobReadSchema,
  message: v.optional(v.string()),
  status: v.picklist(['succeeded', 'failed']),
})

export type CheckConnectionReadSchema = v.InferOutput<typeof CheckConnectionReadSchema>

export const CheckOperationReadSchema = v.object({
  message: v.optional(v.string()),
  status: v.picklist(['succeeded', 'failed']),
})

export type CheckOperationReadSchema = v.InferOutput<typeof CheckOperationReadSchema>

export const DestinationDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationDefinitionIdSchema = v.InferOutput<typeof DestinationDefinitionIdSchema>

export const DestinationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationIdSchema = v.InferOutput<typeof DestinationIdSchema>

export const WorkspaceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type WorkspaceIdSchema = v.InferOutput<typeof WorkspaceIdSchema>

export const CompleteDestinationOAuthRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: v.optional(DestinationIdSchema),
  oAuthInputConfiguration: v.optional(OAuthConfigurationSchema),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  workspaceId: WorkspaceIdSchema,
})

export type CompleteDestinationOAuthRequestSchema = v.InferOutput<
  typeof CompleteDestinationOAuthRequestSchema
>

export const CompleteOAuthResponseSchema = v.any()

export type CompleteOAuthResponseSchema = v.InferOutput<typeof CompleteOAuthResponseSchema>

export const SourceDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceDefinitionIdSchema = v.InferOutput<typeof SourceDefinitionIdSchema>

export const SourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceIdSchema = v.InferOutput<typeof SourceIdSchema>

export const CompleteSourceOauthRequestSchema = v.object({
  oAuthInputConfiguration: v.optional(OAuthConfigurationSchema),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: v.optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type CompleteSourceOauthRequestSchema = v.InferOutput<
  typeof CompleteSourceOauthRequestSchema
>

export const GeographySchema = v.picklist(['auto', 'us', 'eu'])

export type GeographySchema = v.InferOutput<typeof GeographySchema>

export const NamespaceDefinitionTypeSchema = v.pipe(
  v.picklist(['source', 'destination', 'customformat']),
  v.description('Method used for computing final namespace in destination'),
)

export type NamespaceDefinitionTypeSchema = v.InferOutput<typeof NamespaceDefinitionTypeSchema>

export const NonBreakingChangesPreferenceSchema = v.picklist(['ignore', 'disable'])

export type NonBreakingChangesPreferenceSchema = v.InferOutput<
  typeof NonBreakingChangesPreferenceSchema
>

export const OperationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type OperationIdSchema = v.InferOutput<typeof OperationIdSchema>

export const ConnectionScheduleSchema = v.pipe(
  v.object({
    timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
    units: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.description('if null, then no schedule is set.'),
)

export type ConnectionScheduleSchema = v.InferOutput<typeof ConnectionScheduleSchema>

export const ConnectionScheduleDataSchema = v.pipe(
  v.partial(
    v.object({
      basicSchedule: v.object({
        timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
        units: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
      cron: v.object({ cronExpression: v.string(), cronTimeZone: v.string() }),
    }),
  ),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type ConnectionScheduleDataSchema = v.InferOutput<typeof ConnectionScheduleDataSchema>

export const ConnectionScheduleTypeSchema = v.pipe(
  v.picklist(['manual', 'basic', 'cron']),
  v.description('determine how the schedule data should be interpreted'),
)

export type ConnectionScheduleTypeSchema = v.InferOutput<typeof ConnectionScheduleTypeSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['active', 'inactive', 'deprecated']),
  v.description(
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  ),
)

export type ConnectionStatusSchema = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionCreateSchema = v.object({
  destinationId: DestinationIdSchema,
  geography: v.optional(GeographySchema),
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: v.optional(v.boolean()),
  operationIds: v.optional(v.array(OperationIdSchema)),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: v.optional(AirbyteCatalogSchema),
})

export type ConnectionCreateSchema = v.InferOutput<typeof ConnectionCreateSchema>

export const ConnectionIdRequestBodySchema = v.object({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBodySchema = v.InferOutput<typeof ConnectionIdRequestBodySchema>

export const ConnectionReadSchema = v.object({
  breakingChange: v.boolean(),
  connectionId: ConnectionIdSchema,
  destinationId: DestinationIdSchema,
  geography: v.optional(GeographySchema),
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: v.optional(v.boolean()),
  operationIds: v.optional(v.array(OperationIdSchema)),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type ConnectionReadSchema = v.InferOutput<typeof ConnectionReadSchema>

export const ConnectionReadListSchema = v.object({ connections: v.array(ConnectionReadSchema) })

export type ConnectionReadListSchema = v.InferOutput<typeof ConnectionReadListSchema>

export const DestinationSearchSchema = v.partial(
  v.object({
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    destinationName: v.string(),
    name: v.string(),
    workspaceId: WorkspaceIdSchema,
  }),
)

export type DestinationSearchSchema = v.InferOutput<typeof DestinationSearchSchema>

export const SourceSearchSchema = v.partial(
  v.object({
    connectionConfiguration: SourceConfigurationSchema,
    name: v.string(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    sourceName: v.string(),
    workspaceId: WorkspaceIdSchema,
  }),
)

export type SourceSearchSchema = v.InferOutput<typeof SourceSearchSchema>

export const ConnectionSearchSchema = v.partial(
  v.object({
    connectionId: ConnectionIdSchema,
    destination: DestinationSearchSchema,
    destinationId: DestinationIdSchema,
    name: v.string(),
    namespaceDefinition: NamespaceDefinitionTypeSchema,
    namespaceFormat: v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
    schedule: ConnectionScheduleSchema,
    scheduleData: ConnectionScheduleDataSchema,
    scheduleType: ConnectionScheduleTypeSchema,
    source: SourceSearchSchema,
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
  }),
)

export type ConnectionSearchSchema = v.InferOutput<typeof ConnectionSearchSchema>

export const ConnectionStateCreateOrUpdateSchema = v.object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdateSchema = v.InferOutput<
  typeof ConnectionStateCreateOrUpdateSchema
>

export const ConnectionUpdateSchema = v.pipe(
  v.object({
    breakingChange: v.optional(v.boolean()),
    connectionId: ConnectionIdSchema,
    geography: v.optional(GeographySchema),
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to this connection'))),
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: v.optional(v.boolean()),
    operationIds: v.optional(v.array(OperationIdSchema)),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    status: v.optional(ConnectionStatusSchema),
    syncCatalog: v.optional(AirbyteCatalogSchema),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type ConnectionUpdateSchema = v.InferOutput<typeof ConnectionUpdateSchema>

export const DestinationDefinitionCreateSchema = v.object({
  dockerImageTag: v.string(),
  dockerRepository: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  name: v.string(),
  resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
})

export type DestinationDefinitionCreateSchema = v.InferOutput<
  typeof DestinationDefinitionCreateSchema
>

export const CustomDestinationDefinitionCreateSchema = v.object({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomDestinationDefinitionCreateSchema = v.InferOutput<
  typeof CustomDestinationDefinitionCreateSchema
>

export const SourceDefinitionCreateSchema = v.object({
  dockerImageTag: v.string(),
  dockerRepository: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  name: v.string(),
  resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
})

export type SourceDefinitionCreateSchema = v.InferOutput<typeof SourceDefinitionCreateSchema>

export const CustomSourceDefinitionCreateSchema = v.object({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomSourceDefinitionCreateSchema = v.InferOutput<
  typeof CustomSourceDefinitionCreateSchema
>

export const CustomerIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type CustomerIdSchema = v.InferOutput<typeof CustomerIdSchema>

export const CustomerioNotificationConfigurationSchema = v.object({})

export type CustomerioNotificationConfigurationSchema = v.InferOutput<
  typeof CustomerioNotificationConfigurationSchema
>

export const DataTypeSchema = v.picklist(['string', 'number', 'boolean', 'object', 'array'])

export type DataTypeSchema = v.InferOutput<typeof DataTypeSchema>

export const DbMigrationStateSchema = v.picklist([
  'pending',
  'above_target',
  'below_baseline',
  'baseline',
  'ignored',
  'missing_success',
  'missing_failed',
  'success',
  'undone',
  'available',
  'failed',
  'out_of_order',
  'future_success',
  'future_failed',
  'outdated',
  'superseded',
  'deleted',
])

export type DbMigrationStateSchema = v.InferOutput<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = v.object({
  migratedAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  migratedBy: v.optional(v.string()),
  migrationDescription: v.string(),
  migrationScript: v.optional(v.string()),
  migrationState: v.optional(DbMigrationStateSchema),
  migrationType: v.string(),
  migrationVersion: v.string(),
})

export type DbMigrationReadSchema = v.InferOutput<typeof DbMigrationReadSchema>

export const DbMigrationExecutionReadSchema = v.partial(
  v.object({
    executedMigrations: v.array(DbMigrationReadSchema),
    initialVersion: v.string(),
    targetVersion: v.string(),
  }),
)

export type DbMigrationExecutionReadSchema = v.InferOutput<typeof DbMigrationExecutionReadSchema>

export const DbMigrationReadListSchema = v.partial(
  v.object({ migrations: v.array(DbMigrationReadSchema) }),
)

export type DbMigrationReadListSchema = v.InferOutput<typeof DbMigrationReadListSchema>

export const DbMigrationRequestBodySchema = v.object({ database: v.string() })

export type DbMigrationRequestBodySchema = v.InferOutput<typeof DbMigrationRequestBodySchema>

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecificationSchema = v.InferOutput<
  typeof DestinationAuthSpecificationSchema
>

export const DestinationCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: DestinationConfigurationSchema, name: v.string() }),
)

export type DestinationCloneConfigurationSchema = v.InferOutput<
  typeof DestinationCloneConfigurationSchema
>

export const DestinationCloneRequestBodySchema = v.pipe(
  v.object({
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: v.optional(DestinationCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  ),
)

export type DestinationCloneRequestBodySchema = v.InferOutput<
  typeof DestinationCloneRequestBodySchema
>

export const DestinationCoreConfigSchema = v.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: v.optional(DestinationIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfigSchema = v.InferOutput<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = v.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCreateSchema = v.InferOutput<typeof DestinationCreateSchema>

export const DestinationDefinitionIdRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBodySchema = v.InferOutput<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceIdSchema = v.InferOutput<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const NormalizationDestinationDefinitionConfigSchema = v.pipe(
  v.strictObject({
    normalizationIntegrationType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a field indicating the type of integration dialect to use for normalization.',
        ),
      ),
    ),
    normalizationRepository: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
        ),
      ),
    ),
    normalizationTag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a field indicating the tag of the docker repository to be used for normalization.',
        ),
      ),
    ),
    supported: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether the destination definition supports normalization.'),
    ),
  }),
  v.description('describes a normalization config for destination definition'),
)

export type NormalizationDestinationDefinitionConfigSchema = v.InferOutput<
  typeof NormalizationDestinationDefinitionConfigSchema
>

export const ReleaseStageSchema = v.picklist(['alpha', 'beta', 'generally_available', 'custom'])

export type ReleaseStageSchema = v.InferOutput<typeof ReleaseStageSchema>

export const DestinationDefinitionReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: v.string(),
  dockerRepository: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  name: v.string(),
  normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  releaseStage: v.optional(ReleaseStageSchema),
  resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
  supportsDbt: v.pipe(
    v.boolean(),
    v.description(
      'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
    ),
  ),
})

export type DestinationDefinitionReadSchema = v.InferOutput<typeof DestinationDefinitionReadSchema>

export const DestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadListSchema = v.InferOutput<
  typeof DestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationSchema = v.pipe(
  v.any(),
  v.description(
    'The specification for what values are required to configure the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type DestinationDefinitionSpecificationSchema = v.InferOutput<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionSpecificationReadSchema = v.object({
  advancedAuth: v.optional(AdvancedAuthSchema),
  authSpecification: v.optional(AuthSpecificationSchema),
  connectionSpecification: v.optional(DestinationDefinitionSpecificationSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: v.optional(v.string()),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: v.optional(v.array(DestinationSyncModeSchema)),
})

export type DestinationDefinitionSpecificationReadSchema = v.InferOutput<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationDefinitionUpdateSchema = v.pipe(
  v.looseObject({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: v.optional(v.string()),
    resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
  }),
  v.check((input) => ['dockerImageag'].every((key) => key in input)),
)

export type DestinationDefinitionUpdateSchema = v.InferOutput<
  typeof DestinationDefinitionUpdateSchema
>

export const DestinationIdRequestBodySchema = v.object({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBodySchema = v.InferOutput<typeof DestinationIdRequestBodySchema>

export const DestinationOauthConsentRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: v.optional(DestinationIdSchema),
  oAuthInputConfiguration: v.optional(OAuthConfigurationSchema),
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationOauthConsentRequestSchema = v.InferOutput<
  typeof DestinationOauthConsentRequestSchema
>

export const DestinationReadSchema = v.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: v.string(),
  icon: v.optional(v.string()),
  name: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationReadSchema = v.InferOutput<typeof DestinationReadSchema>

export const DestinationReadListSchema = v.object({ destinations: v.array(DestinationReadSchema) })

export type DestinationReadListSchema = v.InferOutput<typeof DestinationReadListSchema>

export const DestinationSnippetReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: v.string(),
  icon: v.optional(v.string()),
  name: v.string(),
})

export type DestinationSnippetReadSchema = v.InferOutput<typeof DestinationSnippetReadSchema>

export const DestinationUpdateSchema = v.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: v.string(),
})

export type DestinationUpdateSchema = v.InferOutput<typeof DestinationUpdateSchema>

export const DiscoverCatalogResultSchema = v.object({
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DiscoverCatalogResultSchema = v.InferOutput<typeof DiscoverCatalogResultSchema>

export const HealthCheckReadSchema = v.object({ available: v.boolean() })

export type HealthCheckReadSchema = v.InferOutput<typeof HealthCheckReadSchema>

export const ImportReadSchema = v.object({
  reason: v.optional(v.string()),
  status: v.picklist(['succeeded', 'failed']),
})

export type ImportReadSchema = v.InferOutput<typeof ImportReadSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ResourceIdSchema = v.InferOutput<typeof ResourceIdSchema>

export const ImportRequestBodySchema = v.object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBodySchema = v.InferOutput<typeof ImportRequestBodySchema>

export const InternalOperationResultSchema = v.object({ succeeded: v.boolean() })

export type InternalOperationResultSchema = v.InferOutput<typeof InternalOperationResultSchema>

export const InvalidInputPropertySchema = v.object({
  invalidValue: v.optional(v.string()),
  message: v.optional(v.string()),
  propertyPath: v.string(),
})

export type InvalidInputPropertySchema = v.InferOutput<typeof InvalidInputPropertySchema>

export const InvalidInputExceptionInfoSchema = v.object({
  exceptionClassName: v.optional(v.string()),
  exceptionStack: v.optional(v.array(v.string())),
  message: v.string(),
  validationErrors: v.array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfoSchema = v.InferOutput<typeof InvalidInputExceptionInfoSchema>

export const JobCreatedAtSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description('epoch time of the latest sync job. null if no sync job has taken place.'),
)

export type JobCreatedAtSchema = v.InferOutput<typeof JobCreatedAtSchema>

export const JobIdSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type JobIdSchema = v.InferOutput<typeof JobIdSchema>

export const SourceDefinitionReadSchema = v.object({
  dockerImageTag: v.string(),
  dockerRepository: v.string(),
  documentationUrl: v.optional(v.pipe(v.string(), v.url())),
  icon: v.optional(v.string()),
  name: v.string(),
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  releaseStage: v.optional(ReleaseStageSchema),
  resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceType: v.optional(v.picklist(['api', 'file', 'database', 'custom'])),
})

export type SourceDefinitionReadSchema = v.InferOutput<typeof SourceDefinitionReadSchema>

export const JobStatusSchema = v.picklist([
  'pending',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatusSchema = v.InferOutput<typeof JobStatusSchema>

export const JobDebugReadSchema = v.object({
  airbyteVersion: v.string(),
  configId: v.string(),
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export type JobDebugReadSchema = v.InferOutput<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = v.object({ running: v.boolean() })

export type WorkflowStateReadSchema = v.InferOutput<typeof WorkflowStateReadSchema>

export const JobDebugInfoReadSchema = v.object({
  attempts: v.array(AttemptInfoReadSchema),
  job: JobDebugReadSchema,
  workflowState: v.optional(WorkflowStateReadSchema),
})

export type JobDebugInfoReadSchema = v.InferOutput<typeof JobDebugInfoReadSchema>

export const JobIdRequestBodySchema = v.object({ id: JobIdSchema })

export type JobIdRequestBodySchema = v.InferOutput<typeof JobIdRequestBodySchema>

export const ResetConfigSchema = v.pipe(
  v.partial(v.object({ streamsToReset: v.array(StreamDescriptorSchema) })),
  v.description(
    'contains information about how a reset was configured. only populated if the job was a reset.',
  ),
)

export type ResetConfigSchema = v.InferOutput<typeof ResetConfigSchema>

export const JobReadSchema = v.object({
  configId: v.string(),
  configType: JobConfigTypeSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  id: JobIdSchema,
  resetConfig: v.optional(ResetConfigSchema),
  startedAt: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  status: JobStatusSchema,
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type JobReadSchema = v.InferOutput<typeof JobReadSchema>

export const JobInfoLightReadSchema = v.object({ job: JobReadSchema })

export type JobInfoLightReadSchema = v.InferOutput<typeof JobInfoLightReadSchema>

export const JobInfoReadSchema = v.object({
  attempts: v.array(AttemptInfoReadSchema),
  job: JobReadSchema,
})

export type JobInfoReadSchema = v.InferOutput<typeof JobInfoReadSchema>

export const PaginationSchema = v.partial(
  v.object({
    pageSize: v.pipe(v.number(), v.integer()),
    rowOffset: v.pipe(v.number(), v.integer()),
  }),
)

export type PaginationSchema = v.InferOutput<typeof PaginationSchema>

export const JobListRequestBodySchema = v.object({
  configId: v.string(),
  configTypes: v.array(JobConfigTypeSchema),
  includingJobId: v.optional(
    v.pipe(
      JobIdSchema,
      v.description(
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
      ),
    ),
  ),
  pagination: v.optional(PaginationSchema),
})

export type JobListRequestBodySchema = v.InferOutput<typeof JobListRequestBodySchema>

export const JobOptionalReadSchema = v.partial(v.object({ job: JobReadSchema }))

export type JobOptionalReadSchema = v.InferOutput<typeof JobOptionalReadSchema>

export const JobWithAttemptsReadSchema = v.partial(
  v.object({ attempts: v.array(AttemptReadSchema), job: JobReadSchema }),
)

export type JobWithAttemptsReadSchema = v.InferOutput<typeof JobWithAttemptsReadSchema>

export const JobReadListSchema = v.object({
  jobs: v.array(JobWithAttemptsReadSchema),
  totalJobCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('the total count of jobs for the specified connection'),
  ),
})

export type JobReadListSchema = v.InferOutput<typeof JobReadListSchema>

export const KnownExceptionInfoSchema = v.object({
  exceptionClassName: v.optional(v.string()),
  exceptionStack: v.optional(v.array(v.string())),
  message: v.string(),
  rootCauseExceptionClassName: v.optional(v.string()),
  rootCauseExceptionStack: v.optional(v.array(v.string())),
})

export type KnownExceptionInfoSchema = v.InferOutput<typeof KnownExceptionInfoSchema>

export const LogTypeSchema = v.pipe(
  v.picklist(['server', 'scheduler']),
  v.description('type/source of logs produced'),
)

export type LogTypeSchema = v.InferOutput<typeof LogTypeSchema>

export const LogsRequestBodySchema = v.object({ logType: LogTypeSchema })

export type LogsRequestBodySchema = v.InferOutput<typeof LogsRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = v.object({
  exceptionClassName: v.optional(v.string()),
  exceptionStack: v.optional(v.array(v.string())),
  id: v.optional(v.string()),
  message: v.string(),
  rootCauseExceptionClassName: v.optional(v.string()),
  rootCauseExceptionStack: v.optional(v.array(v.string())),
})

export type NotFoundKnownExceptionInfoSchema = v.InferOutput<
  typeof NotFoundKnownExceptionInfoSchema
>

export const NotificationTypeSchema = v.picklist(['slack', 'customerio'])

export type NotificationTypeSchema = v.InferOutput<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = v.object({ webhook: v.string() })

export type SlackNotificationConfigurationSchema = v.InferOutput<
  typeof SlackNotificationConfigurationSchema
>

export const NotificationSchema = v.object({
  customerioConfiguration: v.optional(CustomerioNotificationConfigurationSchema),
  notificationType: NotificationTypeSchema,
  sendOnFailure: v.optional(v.boolean(), true),
  sendOnSuccess: v.optional(v.boolean(), false),
  slackConfiguration: v.optional(SlackNotificationConfigurationSchema),
})

export type NotificationSchema = v.InferOutput<typeof NotificationSchema>

export const NotificationReadSchema = v.object({
  message: v.optional(v.string()),
  status: v.picklist(['succeeded', 'failed']),
})

export type NotificationReadSchema = v.InferOutput<typeof NotificationReadSchema>

export const OAuthConsentReadSchema = v.object({ consentUrl: v.string() })

export type OAuthConsentReadSchema = v.InferOutput<typeof OAuthConsentReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfigurationSchema = v.InferOutput<typeof OAuthInputConfigurationSchema>

export const OperatorDbtSchema = v.object({
  dbtArguments: v.optional(v.string()),
  dockerImage: v.optional(v.string()),
  gitRepoBranch: v.optional(v.string()),
  gitRepoUrl: v.string(),
})

export type OperatorDbtSchema = v.InferOutput<typeof OperatorDbtSchema>

export const OperatorNormalizationSchema = v.partial(v.object({ option: v.literal('basic') }))

export type OperatorNormalizationSchema = v.InferOutput<typeof OperatorNormalizationSchema>

export const OperatorTypeSchema = v.picklist(['normalization', 'dbt', 'webhook'])

export type OperatorTypeSchema = v.InferOutput<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = v.partial(
  v.object({
    dbtCloud: v.object({
      accountId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The account id associated with the job'),
      ),
      jobId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The job id associated with the job'),
      ),
    }),
    executionBody: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
    executionUrl: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
    webhookConfigId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the webhook configs to use from the workspace.'),
    ),
    webhookType: v.literal('dbtCloud'),
  }),
)

export type OperatorWebhookSchema = v.InferOutput<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = v.object({
  dbt: v.optional(OperatorDbtSchema),
  normalization: v.optional(OperatorNormalizationSchema),
  operatorType: OperatorTypeSchema,
  webhook: v.optional(OperatorWebhookSchema),
})

export type OperatorConfigurationSchema = v.InferOutput<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = v.object({
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationCreateSchema = v.InferOutput<typeof OperationCreateSchema>

export const OperationIdRequestBodySchema = v.object({ operationId: OperationIdSchema })

export type OperationIdRequestBodySchema = v.InferOutput<typeof OperationIdRequestBodySchema>

export const OperationReadSchema = v.object({
  name: v.string(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationReadSchema = v.InferOutput<typeof OperationReadSchema>

export const OperationReadListSchema = v.object({ operations: v.array(OperationReadSchema) })

export type OperationReadListSchema = v.InferOutput<typeof OperationReadListSchema>

export const OperationUpdateSchema = v.object({
  name: v.string(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdateSchema = v.InferOutput<typeof OperationUpdateSchema>

export const PrivateDestinationDefinitionReadSchema = v.object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: v.boolean(),
})

export type PrivateDestinationDefinitionReadSchema = v.InferOutput<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadListSchema = v.InferOutput<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const PrivateSourceDefinitionReadSchema = v.object({
  granted: v.boolean(),
  sourceDefinition: SourceDefinitionReadSchema,
})

export type PrivateSourceDefinitionReadSchema = v.InferOutput<
  typeof PrivateSourceDefinitionReadSchema
>

export const PrivateSourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadListSchema = v.InferOutput<
  typeof PrivateSourceDefinitionReadListSchema
>

export const SaveAttemptSyncConfigRequestBodySchema = v.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBodySchema = v.InferOutput<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const SaveStatsRequestBodySchema = v.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
})

export type SaveStatsRequestBodySchema = v.InferOutput<typeof SaveStatsRequestBodySchema>

export const SchemaChangeSchema = v.picklist(['no_change', 'non_breaking', 'breaking'])

export type SchemaChangeSchema = v.InferOutput<typeof SchemaChangeSchema>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: v.any(),
})

export type SetInstancewideDestinationOauthParamsRequestBodySchema = v.InferOutput<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const SetInstancewideSourceOauthParamsRequestBodySchema = v.object({
  params: v.any(),
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SetInstancewideSourceOauthParamsRequestBodySchema = v.InferOutput<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const WorkflowIdSchema = v.string()

export type WorkflowIdSchema = v.InferOutput<typeof WorkflowIdSchema>

export const SetWorkflowInAttemptRequestBodySchema = v.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  processingTaskQueue: v.optional(v.string(), ''),
  workflowId: WorkflowIdSchema,
})

export type SetWorkflowInAttemptRequestBodySchema = v.InferOutput<
  typeof SetWorkflowInAttemptRequestBodySchema
>

export const SlugRequestBodySchema = v.object({ slug: v.string() })

export type SlugRequestBodySchema = v.InferOutput<typeof SlugRequestBodySchema>

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecificationSchema = v.InferOutput<typeof SourceAuthSpecificationSchema>

export const SourceCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: SourceConfigurationSchema, name: v.string() }),
)

export type SourceCloneConfigurationSchema = v.InferOutput<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = v.pipe(
  v.object({
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: v.optional(SourceCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  ),
)

export type SourceCloneRequestBodySchema = v.InferOutput<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = v.object({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: v.optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfigSchema = v.InferOutput<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = v.object({
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCreateSchema = v.InferOutput<typeof SourceCreateSchema>

export const SourceDefinitionIdRequestBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBodySchema = v.InferOutput<
  typeof SourceDefinitionIdRequestBodySchema
>

export const SourceDefinitionIdWithWorkspaceIdSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceIdSchema = v.InferOutput<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const SourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadListSchema = v.InferOutput<typeof SourceDefinitionReadListSchema>

export const SourceDefinitionSpecificationSchema = v.pipe(
  v.object({}),
  v.description(
    'The specification for what values are required to configure the sourceDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type SourceDefinitionSpecificationSchema = v.InferOutput<
  typeof SourceDefinitionSpecificationSchema
>

export const SourceDefinitionSpecificationReadSchema = v.object({
  advancedAuth: v.optional(AdvancedAuthSchema),
  authSpecification: v.optional(AuthSpecificationSchema),
  connectionSpecification: v.optional(SourceDefinitionSpecificationSchema),
  documentationUrl: v.optional(v.string()),
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionSpecificationReadSchema = v.InferOutput<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceDefinitionUpdateSchema = v.pipe(
  v.object({
    dockerImageTag: v.string(),
    resourceRequirements: v.optional(ActorDefinitionResourceRequirementsSchema),
    sourceDefinitionId: SourceDefinitionIdSchema,
  }),
  v.description(
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  ),
)

export type SourceDefinitionUpdateSchema = v.InferOutput<typeof SourceDefinitionUpdateSchema>

export const SourceDiscoverSchemaReadSchema = v.pipe(
  v.object({
    breakingChange: v.optional(v.boolean()),
    catalog: v.optional(AirbyteCatalogSchema),
    catalogDiff: v.optional(CatalogDiffSchema),
    catalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    connectionStatus: v.optional(ConnectionStatusSchema),
    jobInfo: SynchronousJobReadSchema,
  }),
  v.description(
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
  ),
)

export type SourceDiscoverSchemaReadSchema = v.InferOutput<typeof SourceDiscoverSchemaReadSchema>

export const SourceDiscoverSchemaRequestBodySchema = v.object({
  connectionId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  disable_cache: v.optional(v.boolean()),
  notifySchemaChange: v.optional(v.boolean()),
  sourceId: SourceIdSchema,
})

export type SourceDiscoverSchemaRequestBodySchema = v.InferOutput<
  typeof SourceDiscoverSchemaRequestBodySchema
>

export const SourceDiscoverSchemaWriteRequestBodySchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    configurationHash: v.optional(v.string()),
    connectorVersion: v.optional(v.string()),
    sourceId: v.optional(SourceIdSchema),
  }),
  v.description('to write this requested object to database.'),
)

export type SourceDiscoverSchemaWriteRequestBodySchema = v.InferOutput<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const SourceIdRequestBodySchema = v.object({ sourceId: SourceIdSchema })

export type SourceIdRequestBodySchema = v.InferOutput<typeof SourceIdRequestBodySchema>

export const SourceOauthConsentRequestSchema = v.object({
  oAuthInputConfiguration: v.optional(OAuthConfigurationSchema),
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: v.optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type SourceOauthConsentRequestSchema = v.InferOutput<typeof SourceOauthConsentRequestSchema>

export const SourceReadSchema = v.object({
  connectionConfiguration: SourceConfigurationSchema,
  icon: v.optional(v.string()),
  name: v.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type SourceReadSchema = v.InferOutput<typeof SourceReadSchema>

export const SourceReadListSchema = v.object({ sources: v.array(SourceReadSchema) })

export type SourceReadListSchema = v.InferOutput<typeof SourceReadListSchema>

export const SourceSnippetReadSchema = v.object({
  icon: v.optional(v.string()),
  name: v.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: v.string(),
})

export type SourceSnippetReadSchema = v.InferOutput<typeof SourceSnippetReadSchema>

export const SourceUpdateSchema = v.object({
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  sourceId: SourceIdSchema,
})

export type SourceUpdateSchema = v.InferOutput<typeof SourceUpdateSchema>

export const UploadReadSchema = v.object({
  resourceId: v.optional(ResourceIdSchema),
  status: v.picklist(['succeeded', 'failed']),
})

export type UploadReadSchema = v.InferOutput<typeof UploadReadSchema>

export const WebBackendCheckUpdatesReadSchema = v.pipe(
  v.object({
    destinationDefinitions: v.pipe(v.number(), v.integer()),
    sourceDefinitions: v.pipe(v.number(), v.integer()),
  }),
  v.description('Summary of source and destination definitions that could be updated'),
)

export type WebBackendCheckUpdatesReadSchema = v.InferOutput<
  typeof WebBackendCheckUpdatesReadSchema
>

export const WebBackendConnectionCreateSchema = v.object({
  destinationId: DestinationIdSchema,
  geography: v.optional(GeographySchema),
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  operationIds: v.optional(v.array(OperationIdSchema)),
  operations: v.optional(v.array(OperationCreateSchema)),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: v.optional(AirbyteCatalogSchema),
})

export type WebBackendConnectionCreateSchema = v.InferOutput<
  typeof WebBackendConnectionCreateSchema
>

export const WebBackendConnectionListItemSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    destination: DestinationSnippetReadSchema,
    isSyncing: v.boolean(),
    latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
    latestSyncJobStatus: v.optional(JobStatusSchema),
    name: v.string(),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    schemaChange: SchemaChangeSchema,
    source: SourceSnippetReadSchema,
    status: ConnectionStatusSchema,
  }),
  v.description('Information about a connection that shows up in the connection list view.'),
)

export type WebBackendConnectionListItemSchema = v.InferOutput<
  typeof WebBackendConnectionListItemSchema
>

export const WebBackendConnectionListRequestBodySchema = v.object({
  destinationId: v.optional(v.array(DestinationIdSchema)),
  sourceId: v.optional(v.array(SourceIdSchema)),
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendConnectionListRequestBodySchema = v.InferOutput<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionReadSchema = v.object({
  catalogDiff: v.optional(CatalogDiffSchema),
  catalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  connectionId: ConnectionIdSchema,
  destination: DestinationReadSchema,
  destinationId: DestinationIdSchema,
  geography: v.optional(GeographySchema),
  isSyncing: v.boolean(),
  latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
  latestSyncJobStatus: v.optional(JobStatusSchema),
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  notifySchemaChanges: v.boolean(),
  operationIds: v.optional(v.array(OperationIdSchema)),
  operations: v.optional(v.array(OperationReadSchema)),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  schemaChange: SchemaChangeSchema,
  source: SourceReadSchema,
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type WebBackendConnectionReadSchema = v.InferOutput<typeof WebBackendConnectionReadSchema>

export const WebBackendConnectionReadListSchema = v.object({
  connections: v.array(WebBackendConnectionListItemSchema),
})

export type WebBackendConnectionReadListSchema = v.InferOutput<
  typeof WebBackendConnectionReadListSchema
>

export const WebBackendConnectionRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  withRefreshedCatalog: v.optional(v.boolean()),
})

export type WebBackendConnectionRequestBodySchema = v.InferOutput<
  typeof WebBackendConnectionRequestBodySchema
>

export const WebBackendOperationCreateOrUpdateSchema = v.object({
  name: v.string(),
  operationId: v.optional(OperationIdSchema),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendOperationCreateOrUpdateSchema = v.InferOutput<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    geography: v.optional(GeographySchema),
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to the connection'))),
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: v.optional(v.boolean()),
    operations: v.optional(v.array(WebBackendOperationCreateOrUpdateSchema)),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    skipReset: v.optional(v.boolean()),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    status: v.optional(ConnectionStatusSchema),
    syncCatalog: v.optional(AirbyteCatalogSchema),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type WebBackendConnectionUpdateSchema = v.InferOutput<
  typeof WebBackendConnectionUpdateSchema
>

export const WebBackendGeographiesListResultSchema = v.object({
  geographies: v.array(GeographySchema),
})

export type WebBackendGeographiesListResultSchema = v.InferOutput<
  typeof WebBackendGeographiesListResultSchema
>

export const WebBackendWorkspaceStateSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceStateSchema = v.InferOutput<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = v.object({
  hasConnections: v.boolean(),
  hasDestinations: v.boolean(),
  hasSources: v.boolean(),
})

export type WebBackendWorkspaceStateResultSchema = v.InferOutput<
  typeof WebBackendWorkspaceStateResultSchema
>

export const WebhookConfigReadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('human-readable name e.g. for display in UI')),
    ),
  }),
  v.description('the readable info for a webhook config; omits sensitive info e.g. auth token'),
)

export type WebhookConfigReadSchema = v.InferOutput<typeof WebhookConfigReadSchema>

export const WebhookConfigWriteSchema = v.partial(
  v.object({
    authToken: v.pipe(
      v.string(),
      v.description('an auth token, to be passed as the value for an HTTP Authorization header.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('human readable name for this webhook e.g. for UI display.'),
    ),
    validationUrl: v.pipe(
      v.string(),
      v.description(
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      ),
    ),
  }),
)

export type WebhookConfigWriteSchema = v.InferOutput<typeof WebhookConfigWriteSchema>

export const WorkspaceCreateSchema = v.object({
  anonymousDataCollection: v.optional(v.boolean()),
  defaultGeography: v.optional(GeographySchema),
  displaySetupWizard: v.optional(v.boolean()),
  email: v.optional(v.pipe(v.string(), v.email())),
  name: v.string(),
  news: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  securityUpdates: v.optional(v.boolean()),
  webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
})

export type WorkspaceCreateSchema = v.InferOutput<typeof WorkspaceCreateSchema>

export const WorkspaceGiveFeedbackSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedbackSchema = v.InferOutput<typeof WorkspaceGiveFeedbackSchema>

export const WorkspaceIdRequestBodySchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceIdRequestBodySchema = v.InferOutput<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceReadSchema = v.object({
  anonymousDataCollection: v.optional(v.boolean()),
  customerId: CustomerIdSchema,
  defaultGeography: v.optional(GeographySchema),
  displaySetupWizard: v.optional(v.boolean()),
  email: v.optional(v.pipe(v.string(), v.email())),
  feedbackDone: v.optional(v.boolean()),
  firstCompletedSync: v.optional(v.boolean()),
  initialSetupComplete: v.boolean(),
  name: v.string(),
  news: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  securityUpdates: v.optional(v.boolean()),
  slug: v.string(),
  webhookConfigs: v.optional(v.array(WebhookConfigReadSchema)),
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceReadSchema = v.InferOutput<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = v.object({ workspaces: v.array(WorkspaceReadSchema) })

export type WorkspaceReadListSchema = v.InferOutput<typeof WorkspaceReadListSchema>

export const WorkspaceUpdateSchema = v.pipe(
  v.object({
    anonymousDataCollection: v.optional(v.boolean()),
    defaultGeography: v.optional(GeographySchema),
    displaySetupWizard: v.optional(v.boolean()),
    email: v.optional(v.pipe(v.string(), v.email())),
    initialSetupComplete: v.optional(v.boolean()),
    news: v.optional(v.boolean()),
    notifications: v.optional(v.array(NotificationSchema)),
    securityUpdates: v.optional(v.boolean()),
    webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
    workspaceId: WorkspaceIdSchema,
  }),
  v.description(
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  ),
)

export type WorkspaceUpdateSchema = v.InferOutput<typeof WorkspaceUpdateSchema>

export const WorkspaceUpdateNameSchema = v.object({
  name: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUpdateNameSchema = v.InferOutput<typeof WorkspaceUpdateNameSchema>
