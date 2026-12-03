import { Schema, SchemaTransformation } from 'effect'

export const CertsCertificateBasicsSchema = Schema.Struct({
  dns_names: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  has_private: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  is_ca: Schema.optionalKey(Schema.Boolean),
  issuer_cn: Schema.optionalKey(Schema.String),
  not_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  not_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  subject_cn: Schema.optionalKey(Schema.String),
})

export type CertsCertificateBasicsSchema = Schema.Schema.Type<typeof CertsCertificateBasicsSchema>

export const APIAllCertificateBasicsSchema = Schema.Struct({
  certs: Schema.optionalKey(Schema.NullOr(Schema.Array(CertsCertificateBasicsSchema))),
})

export type APIAllCertificateBasicsSchema = Schema.Schema.Type<typeof APIAllCertificateBasicsSchema>

export const APIAllCertificatesSchema = Schema.Struct({
  certs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type APIAllCertificatesSchema = Schema.Schema.Type<typeof APIAllCertificatesSchema>

export const APICertificateStatusMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      ],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Certificate added'] }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
})

export type APICertificateStatusMessageSchema = Schema.Schema.Type<
  typeof APICertificateStatusMessageSchema
>

export const CORSConfigSchema = Schema.Struct({
  allow_credentials: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  allowed_headers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['Origin', 'Accept', 'Content-Type', 'Authorization']],
    }),
  ),
  allowed_methods: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['GET', 'HEAD', 'POST']],
    }),
  ),
  allowed_origins: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['https://*.foo.com']],
    }),
  ),
  debug: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  exposed_headers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['Accept', 'Content-Type']],
    }),
  ),
  max_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [24] }),
  ),
  options_passthrough: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
})

export type CORSConfigSchema = Schema.Schema.Type<typeof CORSConfigSchema>

export const AnalyticsPluginConfigSchema = Schema.Struct({
  enable: Schema.optionalKey(Schema.Boolean),
  func_name: Schema.optionalKey(Schema.String),
  plugin_path: Schema.optionalKey(Schema.String),
})

export type AnalyticsPluginConfigSchema = Schema.Schema.Type<typeof AnalyticsPluginConfigSchema>

export const SignatureConfigSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  allowed_clock_skew: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error_message: Schema.optionalKey(Schema.String),
  header: Schema.optionalKey(Schema.String),
  param_name: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  use_param: Schema.optionalKey(Schema.Boolean),
})

export type SignatureConfigSchema = Schema.Schema.Type<typeof SignatureConfigSchema>

export const AuthConfigSchema = Schema.Struct({
  auth_header_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Authorization'] }),
  ),
  cookie_name: Schema.optionalKey(Schema.String),
  disable_header: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  param_name: Schema.optionalKey(Schema.String),
  signature: Schema.optionalKey(SignatureConfigSchema),
  use_certificate: Schema.optionalKey(Schema.Boolean),
  use_cookie: Schema.optionalKey(Schema.Boolean),
  use_param: Schema.optionalKey(Schema.Boolean),
  validate_signature: Schema.optionalKey(Schema.Boolean),
})

export type AuthConfigSchema = Schema.Schema.Type<typeof AuthConfigSchema>

export const AuthProviderMetaSchema = Schema.Struct({
  meta: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  name: Schema.optionalKey(Schema.String),
  storage_engine: Schema.optionalKey(Schema.String),
})

export type AuthProviderMetaSchema = Schema.Schema.Type<typeof AuthProviderMetaSchema>

export const CacheOptionsSchema = Schema.Struct({
  cache_all_safe_requests: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  cache_by_headers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  cache_control_ttl_header: Schema.optionalKey(Schema.String),
  cache_response_codes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [60] }),
  ),
  enable_cache: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enable_upstream_cache_control: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
})

export type CacheOptionsSchema = Schema.Schema.Type<typeof CacheOptionsSchema>

export const MiddlewareDefinitionSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PreMiddlewareFunction'] }),
  ),
  path: Schema.optionalKey(Schema.String),
  raw_body_only: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  require_session: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
})

export type MiddlewareDefinitionSchema = Schema.Schema.Type<typeof MiddlewareDefinitionSchema>

export const MiddlewareIdExtractorSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  extract_from: Schema.optionalKey(Schema.String),
  extract_with: Schema.optionalKey(Schema.String),
  extractor_config: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
})

export type MiddlewareIdExtractorSchema = Schema.Schema.Type<typeof MiddlewareIdExtractorSchema>

export const MiddlewareSectionSchema = Schema.Struct({
  auth_check: Schema.optionalKey(MiddlewareDefinitionSchema),
  driver: Schema.optionalKey(Schema.String),
  id_extractor: Schema.optionalKey(MiddlewareIdExtractorSchema),
  post: Schema.optionalKey(Schema.NullOr(Schema.Array(MiddlewareDefinitionSchema))),
  post_key_auth: Schema.optionalKey(Schema.NullOr(Schema.Array(MiddlewareDefinitionSchema))),
  pre: Schema.optionalKey(Schema.NullOr(Schema.Array(MiddlewareDefinitionSchema))),
  response: Schema.optionalKey(Schema.NullOr(Schema.Array(MiddlewareDefinitionSchema))),
})

export type MiddlewareSectionSchema = Schema.Schema.Type<typeof MiddlewareSectionSchema>

export const VersionDefinitionSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  fallback_to_default: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['x-api-version'] })),
  location: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['header'] })),
  name: Schema.optionalKey(Schema.String),
  strip_path: Schema.optionalKey(Schema.Boolean),
  strip_versioning_data: Schema.optionalKey(Schema.Boolean),
  url_versioning_pattern: Schema.optionalKey(Schema.String),
  versions: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
})

export type VersionDefinitionSchema = Schema.Schema.Type<typeof VersionDefinitionSchema>

export const EventHandlerTriggerConfigSchema = Schema.Struct({
  handler_meta: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  handler_name: Schema.optionalKey(Schema.String),
})

export type EventHandlerTriggerConfigSchema = Schema.Schema.Type<
  typeof EventHandlerTriggerConfigSchema
>

export const EventHandlerMetaConfigSchema = Schema.Struct({
  events: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Array(EventHandlerTriggerConfigSchema))),
  ),
})

export type EventHandlerMetaConfigSchema = Schema.Schema.Type<typeof EventHandlerMetaConfigSchema>

export const IntrospectionCacheSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type IntrospectionCacheSchema = Schema.Schema.Type<typeof IntrospectionCacheSchema>

export const IntrospectionSchema = Schema.Struct({
  cache: Schema.optionalKey(IntrospectionCacheSchema),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  identity_base_field: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type IntrospectionSchema = Schema.Schema.Type<typeof IntrospectionSchema>

export const JWTValidationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  expires_at_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  identity_base_field: Schema.optionalKey(Schema.String),
  issued_at_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  not_before_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  signing_method: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
})

export type JWTValidationSchema = Schema.Schema.Type<typeof JWTValidationSchema>

export const ProviderSchema = Schema.Struct({
  introspection: Schema.optionalKey(IntrospectionSchema),
  jwt: Schema.optionalKey(JWTValidationSchema),
})

export type ProviderSchema = Schema.Schema.Type<typeof ProviderSchema>

export const ExternalOAuthSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  providers: Schema.optionalKey(Schema.NullOr(Schema.Array(ProviderSchema))),
})

export type ExternalOAuthSchema = Schema.Schema.Type<typeof ExternalOAuthSchema>

export const GlobalRateLimitSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  per: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
})

export type GlobalRateLimitSchema = Schema.Schema.Type<typeof GlobalRateLimitSchema>

export const GraphQLTypeFieldsSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  type: Schema.optionalKey(Schema.String),
})

export type GraphQLTypeFieldsSchema = Schema.Schema.Type<typeof GraphQLTypeFieldsSchema>

export const GraphQLEngineDataSourceSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.Unknown),
  internal: Schema.optionalKey(Schema.Boolean),
  kind: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  root_fields: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphQLTypeFieldsSchema))),
})

export type GraphQLEngineDataSourceSchema = Schema.Schema.Type<typeof GraphQLEngineDataSourceSchema>

export const GraphQLFieldConfigSchema = Schema.Struct({
  disable_default_mapping: Schema.optionalKey(Schema.Boolean),
  field_name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  type_name: Schema.optionalKey(Schema.String),
})

export type GraphQLFieldConfigSchema = Schema.Schema.Type<typeof GraphQLFieldConfigSchema>

export const UDGGlobalHeaderSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type UDGGlobalHeaderSchema = Schema.Schema.Type<typeof UDGGlobalHeaderSchema>

export const GraphQLEngineConfigSchema = Schema.Struct({
  data_sources: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphQLEngineDataSourceSchema))),
  field_configs: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphQLFieldConfigSchema))),
  global_headers: Schema.optionalKey(Schema.NullOr(Schema.Array(UDGGlobalHeaderSchema))),
})

export type GraphQLEngineConfigSchema = Schema.Schema.Type<typeof GraphQLEngineConfigSchema>

export const GraphQLIntrospectionConfigSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
})

export type GraphQLIntrospectionConfigSchema = Schema.Schema.Type<
  typeof GraphQLIntrospectionConfigSchema
>

export const GraphQLPlaygroundSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  path: Schema.optionalKey(Schema.String),
})

export type GraphQLPlaygroundSchema = Schema.Schema.Type<typeof GraphQLPlaygroundSchema>

export const GraphQLProxyFeaturesConfigSchema = Schema.Struct({
  use_immutable_headers: Schema.optionalKey(Schema.Boolean),
})

export type GraphQLProxyFeaturesConfigSchema = Schema.Schema.Type<
  typeof GraphQLProxyFeaturesConfigSchema
>

export const RequestHeadersRewriteConfigSchema = Schema.Struct({
  remove: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
})

export type RequestHeadersRewriteConfigSchema = Schema.Schema.Type<
  typeof RequestHeadersRewriteConfigSchema
>

export const GraphQLResponseExtensionsSchema = Schema.Struct({
  on_error_forwarding: Schema.optionalKey(Schema.Boolean),
})

export type GraphQLResponseExtensionsSchema = Schema.Schema.Type<
  typeof GraphQLResponseExtensionsSchema
>

export const GraphQLProxyConfigSchema = Schema.Struct({
  auth_headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  features: Schema.optionalKey(GraphQLProxyFeaturesConfigSchema),
  request_headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  request_headers_rewrite: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, RequestHeadersRewriteConfigSchema)),
  ),
  subscription_type: Schema.optionalKey(Schema.String),
  use_response_extensions: Schema.optionalKey(GraphQLResponseExtensionsSchema),
})

export type GraphQLProxyConfigSchema = Schema.Schema.Type<typeof GraphQLProxyConfigSchema>

export const GraphQLSubgraphConfigSchema = Schema.Struct({ sdl: Schema.optionalKey(Schema.String) })

export type GraphQLSubgraphConfigSchema = Schema.Schema.Type<typeof GraphQLSubgraphConfigSchema>

export const GraphQLSubgraphEntitySchema = Schema.Struct({
  api_id: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  name: Schema.optionalKey(Schema.String),
  sdl: Schema.optionalKey(Schema.String),
  subscription_type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type GraphQLSubgraphEntitySchema = Schema.Schema.Type<typeof GraphQLSubgraphEntitySchema>

export const GraphQLSupergraphConfigSchema = Schema.Struct({
  disable_query_batching: Schema.optionalKey(Schema.Boolean),
  global_headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  merged_sdl: Schema.optionalKey(Schema.String),
  subgraphs: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphQLSubgraphEntitySchema))),
  updated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type GraphQLSupergraphConfigSchema = Schema.Schema.Type<typeof GraphQLSupergraphConfigSchema>

export const DatasourceSourceConfigSchema = Schema.Struct({
  data_source_config: Schema.optionalKey(Schema.Unknown),
  kind: Schema.optionalKey(Schema.String),
})

export type DatasourceSourceConfigSchema = Schema.Schema.Type<typeof DatasourceSourceConfigSchema>

export const DatasourceMappingConfigurationSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  path: Schema.optionalKey(Schema.String),
})

export type DatasourceMappingConfigurationSchema = Schema.Schema.Type<
  typeof DatasourceMappingConfigurationSchema
>

export const DatasourceTypeFieldConfigurationSchema = Schema.Struct({
  data_source: Schema.optionalKey(DatasourceSourceConfigSchema),
  field_name: Schema.optionalKey(Schema.String),
  mapping: Schema.optionalKey(DatasourceMappingConfigurationSchema),
  type_name: Schema.optionalKey(Schema.String),
})

export type DatasourceTypeFieldConfigurationSchema = Schema.Schema.Type<
  typeof DatasourceTypeFieldConfigurationSchema
>

export const GraphQLConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  engine: Schema.optionalKey(GraphQLEngineConfigSchema),
  execution_mode: Schema.optionalKey(
    Schema.Literals(['proxyOnly', 'executionEngine', 'subgraph', 'supergraph', '']),
  ),
  introspection: Schema.optionalKey(GraphQLIntrospectionConfigSchema),
  last_schema_update: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  playground: Schema.optionalKey(GraphQLPlaygroundSchema),
  proxy: Schema.optionalKey(GraphQLProxyConfigSchema),
  schema: Schema.optionalKey(Schema.String),
  subgraph: Schema.optionalKey(GraphQLSubgraphConfigSchema),
  supergraph: Schema.optionalKey(GraphQLSupergraphConfigSchema),
  type_field_configurations: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DatasourceTypeFieldConfigurationSchema)),
  ),
  version: Schema.optionalKey(Schema.Literals(['1', '2', ''])),
})

export type GraphQLConfigSchema = Schema.Schema.Type<typeof GraphQLConfigSchema>

export const NotificationsManagerSchema = Schema.Struct({
  oauth_on_keychange_url: Schema.optionalKey(Schema.String),
  shared_secret: Schema.optionalKey(Schema.String),
})

export type NotificationsManagerSchema = Schema.Schema.Type<typeof NotificationsManagerSchema>

export const OIDProviderConfigSchema = Schema.Struct({
  client_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  issuer: Schema.optionalKey(Schema.String),
})

export type OIDProviderConfigSchema = Schema.Schema.Type<typeof OIDProviderConfigSchema>

export const OpenIDOptionsSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.NullOr(Schema.Array(OIDProviderConfigSchema))),
  segregate_by_client: Schema.optionalKey(Schema.Boolean),
})

export type OpenIDOptionsSchema = Schema.Schema.Type<typeof OpenIDOptionsSchema>

export const ServiceDiscoveryConfigurationSchema = Schema.Struct({
  cache_disabled: Schema.optionalKey(Schema.Boolean),
  cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data_path: Schema.optionalKey(Schema.String),
  endpoint_returns_list: Schema.optionalKey(Schema.Boolean),
  parent_data_path: Schema.optionalKey(Schema.String),
  port_data_path: Schema.optionalKey(Schema.String),
  query_endpoint: Schema.optionalKey(Schema.String),
  target_path: Schema.optionalKey(Schema.String),
  use_discovery_service: Schema.optionalKey(Schema.Boolean),
  use_nested_query: Schema.optionalKey(Schema.Boolean),
  use_target_list: Schema.optionalKey(Schema.Boolean),
})

export type ServiceDiscoveryConfigurationSchema = Schema.Schema.Type<
  typeof ServiceDiscoveryConfigurationSchema
>

export const ProxyConfigSchema = Schema.Struct({
  check_host_against_uptime_tests: Schema.optionalKey(Schema.Boolean),
  disable_strip_slash: Schema.optionalKey(Schema.Boolean),
  enable_load_balancing: Schema.optionalKey(Schema.Boolean),
  listen_path: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/relative-path-examples/'] }),
  ),
  preserve_host_header: Schema.optionalKey(Schema.Boolean),
  service_discovery: Schema.optionalKey(ServiceDiscoveryConfigurationSchema),
  strip_listen_path: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  target_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  target_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://httpbin.org/'] }),
  ),
  transport: Schema.optionalKey(
    Schema.Struct({
      proxy_url: Schema.optionalKey(Schema.String),
      ssl_ciphers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      ssl_force_common_name_check: Schema.optionalKey(Schema.Boolean),
      ssl_insecure_skip_verify: Schema.optionalKey(Schema.Boolean),
      ssl_max_version: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      ssl_min_version: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
})

export type ProxyConfigSchema = Schema.Schema.Type<typeof ProxyConfigSchema>

export const RequestSigningMetaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  certificate_id: Schema.optionalKey(Schema.String),
  header_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  is_enabled: Schema.optionalKey(Schema.Boolean),
  key_id: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  signature_header: Schema.optionalKey(Schema.String),
})

export type RequestSigningMetaSchema = Schema.Schema.Type<typeof RequestSigningMetaSchema>

export const ResponseProcessorSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Unknown),
})

export type ResponseProcessorSchema = Schema.Schema.Type<typeof ResponseProcessorSchema>

export const ScopeClaimSchema = Schema.Struct({
  scope_claim_name: Schema.optionalKey(Schema.String),
  scope_to_policy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ScopeClaimSchema = Schema.Schema.Type<typeof ScopeClaimSchema>

export const ScopesSchema = Schema.Struct({
  jwt: Schema.optionalKey(ScopeClaimSchema),
  oidc: Schema.optionalKey(ScopeClaimSchema),
})

export type ScopesSchema = Schema.Schema.Type<typeof ScopesSchema>

export const SessionProviderMetaSchema = Schema.Struct({
  meta: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  name: Schema.optionalKey(Schema.String),
  storage_engine: Schema.optionalKey(Schema.String),
})

export type SessionProviderMetaSchema = Schema.Schema.Type<typeof SessionProviderMetaSchema>

export const CheckCommandSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type CheckCommandSchema = Schema.Schema.Type<typeof CheckCommandSchema>

export const HostCheckObjectSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  commands: Schema.optionalKey(Schema.NullOr(Schema.Array(CheckCommandSchema))),
  enable_proxy_protocol: Schema.optionalKey(Schema.Boolean),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  method: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  url: Schema.optionalKey(Schema.String),
})

export type HostCheckObjectSchema = Schema.Schema.Type<typeof HostCheckObjectSchema>

export const UptimeTestsConfigSchema = Schema.Struct({
  expire_utime_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  recheck_wait: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  service_discovery: Schema.optionalKey(ServiceDiscoveryConfigurationSchema),
})

export type UptimeTestsConfigSchema = Schema.Schema.Type<typeof UptimeTestsConfigSchema>

export const UptimeTestsSchema = Schema.Struct({
  check_list: Schema.optionalKey(Schema.NullOr(Schema.Array(HostCheckObjectSchema))),
  config: Schema.optionalKey(UptimeTestsConfigSchema),
})

export type UptimeTestsSchema = Schema.Schema.Type<typeof UptimeTestsSchema>

export const CacheMetaSchema = Schema.Struct({
  cache_key_regex: Schema.optionalKey(Schema.String),
  cache_response_codes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CacheMetaSchema = Schema.Schema.Type<typeof CacheMetaSchema>

export const EndpointMethodMetaSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['no_action', 'reply'])),
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
})

export type EndpointMethodMetaSchema = Schema.Schema.Type<typeof EndpointMethodMetaSchema>

export const EndPointMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  ignore_case: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  method_actions: Schema.optionalKey(Schema.Record(Schema.String, EndpointMethodMetaSchema)),
  path: Schema.optionalKey(Schema.String),
})

export type EndPointMetaSchema = Schema.Schema.Type<typeof EndPointMetaSchema>

export const CircuitBreakerMetaSchema = Schema.Struct({
  disable_half_open_state: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  return_to_service_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  samples: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  threshold_percent: Schema.optionalKey(Schema.Number),
})

export type CircuitBreakerMetaSchema = Schema.Schema.Type<typeof CircuitBreakerMetaSchema>

export const TrackEndpointMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type TrackEndpointMetaSchema = Schema.Schema.Type<typeof TrackEndpointMetaSchema>

export const GoPluginMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  func_name: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  plugin_path: Schema.optionalKey(Schema.String),
})

export type GoPluginMetaSchema = Schema.Schema.Type<typeof GoPluginMetaSchema>

export const HardTimeoutMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type HardTimeoutMetaSchema = Schema.Schema.Type<typeof HardTimeoutMetaSchema>

export const InternalMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type InternalMetaSchema = Schema.Schema.Type<typeof InternalMetaSchema>

export const MethodTransformMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  to_method: Schema.optionalKey(Schema.String),
})

export type MethodTransformMetaSchema = Schema.Schema.Type<typeof MethodTransformMetaSchema>

export const MockResponseMetaSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  disabled: Schema.optionalKey(Schema.Boolean),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  ignore_case: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type MockResponseMetaSchema = Schema.Schema.Type<typeof MockResponseMetaSchema>

export const PersistGraphQLMetaSchema = Schema.Struct({
  method: Schema.optionalKey(Schema.String),
  operation: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  variables: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
})

export type PersistGraphQLMetaSchema = Schema.Schema.Type<typeof PersistGraphQLMetaSchema>

export const RateLimitMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
})

export type RateLimitMetaSchema = Schema.Schema.Type<typeof RateLimitMetaSchema>

export const RequestSizeMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  size_limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type RequestSizeMetaSchema = Schema.Schema.Type<typeof RequestSizeMetaSchema>

export const TemplateDataSchema = Schema.Struct({
  enable_session: Schema.optionalKey(Schema.Boolean),
  input_type: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
  template_mode: Schema.optionalKey(Schema.Literals(['blob', 'file'])),
  template_source: Schema.optionalKey(Schema.String),
})

export type TemplateDataSchema = Schema.Schema.Type<typeof TemplateDataSchema>

export const TemplateMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  template_data: Schema.optionalKey(TemplateDataSchema),
})

export type TemplateMetaSchema = Schema.Schema.Type<typeof TemplateMetaSchema>

export const HeaderInjectionMetaSchema = Schema.Struct({
  act_on: Schema.optionalKey(Schema.Boolean),
  add_headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  delete_headers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  disabled: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type HeaderInjectionMetaSchema = Schema.Schema.Type<typeof HeaderInjectionMetaSchema>

export const TransformJQMetaSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type TransformJQMetaSchema = Schema.Schema.Type<typeof TransformJQMetaSchema>

export const StringRegexMapSchema = Schema.Struct({
  match_rx: Schema.optionalKey(Schema.String),
  reverse: Schema.optionalKey(Schema.Boolean),
})

export type StringRegexMapSchema = Schema.Schema.Type<typeof StringRegexMapSchema>

export const RoutingTriggerOptionsSchema = Schema.Struct({
  header_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)),
  ),
  path_part_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)),
  ),
  payload_matches: Schema.optionalKey(StringRegexMapSchema),
  query_val_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)),
  ),
  request_context_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)),
  ),
  session_meta_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)),
  ),
})

export type RoutingTriggerOptionsSchema = Schema.Schema.Type<typeof RoutingTriggerOptionsSchema>

export const RoutingTriggerSchema = Schema.Struct({
  on: Schema.optionalKey(Schema.Literals(['all', 'any'])),
  options: Schema.optionalKey(RoutingTriggerOptionsSchema),
  rewrite_to: Schema.optionalKey(Schema.String),
})

export type RoutingTriggerSchema = Schema.Schema.Type<typeof RoutingTriggerSchema>

export const URLRewriteMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  match_pattern: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  rewrite_to: Schema.optionalKey(Schema.String),
  triggers: Schema.optionalKey(Schema.NullOr(Schema.Array(RoutingTriggerSchema))),
})

export type URLRewriteMetaSchema = Schema.Schema.Type<typeof URLRewriteMetaSchema>

export const ValidatePathMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  error_response_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  schema_b64: Schema.optionalKey(Schema.String),
})

export type ValidatePathMetaSchema = Schema.Schema.Type<typeof ValidatePathMetaSchema>

export const ValidateRequestMetaSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  error_response_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type ValidateRequestMetaSchema = Schema.Schema.Type<typeof ValidateRequestMetaSchema>

export const VirtualMetaSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  function_source_type: Schema.optionalKey(Schema.Literals(['blob', 'file'])),
  function_source_uri: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  proxy_on_error: Schema.optionalKey(Schema.Boolean),
  response_function_name: Schema.optionalKey(Schema.String),
  use_session: Schema.optionalKey(Schema.Boolean),
})

export type VirtualMetaSchema = Schema.Schema.Type<typeof VirtualMetaSchema>

export const ExtendedPathsSetSchema = Schema.Struct({
  advance_cache_config: Schema.optionalKey(Schema.Array(CacheMetaSchema)),
  black_list: Schema.optionalKey(Schema.Array(EndPointMetaSchema)),
  cache: Schema.optionalKey(Schema.Array(Schema.String)),
  circuit_breakers: Schema.optionalKey(Schema.Array(CircuitBreakerMetaSchema)),
  do_not_track_endpoints: Schema.optionalKey(Schema.Array(TrackEndpointMetaSchema)),
  go_plugin: Schema.optionalKey(Schema.Array(GoPluginMetaSchema)),
  hard_timeouts: Schema.optionalKey(Schema.Array(HardTimeoutMetaSchema)),
  ignored: Schema.optionalKey(Schema.Array(EndPointMetaSchema)),
  internal: Schema.optionalKey(Schema.Array(InternalMetaSchema)),
  method_transforms: Schema.optionalKey(Schema.Array(MethodTransformMetaSchema)),
  mock_response: Schema.optionalKey(Schema.Array(MockResponseMetaSchema)),
  persist_graphql: Schema.optionalKey(Schema.NullOr(Schema.Array(PersistGraphQLMetaSchema))),
  rate_limit: Schema.optionalKey(Schema.NullOr(Schema.Array(RateLimitMetaSchema))),
  size_limits: Schema.optionalKey(Schema.Array(RequestSizeMetaSchema)),
  track_endpoints: Schema.optionalKey(Schema.Array(TrackEndpointMetaSchema)),
  transform: Schema.optionalKey(Schema.Array(TemplateMetaSchema)),
  transform_headers: Schema.optionalKey(Schema.Array(HeaderInjectionMetaSchema)),
  transform_jq: Schema.optionalKey(Schema.Array(TransformJQMetaSchema)),
  transform_jq_response: Schema.optionalKey(Schema.Array(TransformJQMetaSchema)),
  transform_response: Schema.optionalKey(Schema.Array(TemplateMetaSchema)),
  transform_response_headers: Schema.optionalKey(Schema.Array(HeaderInjectionMetaSchema)),
  url_rewrites: Schema.optionalKey(Schema.Array(URLRewriteMetaSchema)),
  validate_json: Schema.optionalKey(Schema.Array(ValidatePathMetaSchema)),
  validate_request: Schema.optionalKey(Schema.Array(ValidateRequestMetaSchema)),
  virtual: Schema.optionalKey(Schema.Array(VirtualMetaSchema)),
  white_list: Schema.optionalKey(Schema.Array(EndPointMetaSchema)),
})

export type ExtendedPathsSetSchema = Schema.Schema.Type<typeof ExtendedPathsSetSchema>

export const VersionInfoSchema = Schema.Struct({
  expires: Schema.optionalKey(Schema.String),
  extended_paths: Schema.optionalKey(ExtendedPathsSetSchema),
  global_headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  global_headers_disabled: Schema.optionalKey(Schema.Boolean),
  global_headers_remove: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  global_response_headers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
  ),
  global_response_headers_disabled: Schema.optionalKey(Schema.Boolean),
  global_response_headers_remove: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  global_size_limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignore_endpoint_case: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  override_target: Schema.optionalKey(Schema.String),
  paths: Schema.optionalKey(
    Schema.Struct({
      black_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      white_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    }),
  ),
  use_extended_paths: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type VersionInfoSchema = Schema.Schema.Type<typeof VersionInfoSchema>

export const VersionDataSchema = Schema.Struct({
  default_version: Schema.optionalKey(Schema.String),
  not_versioned: Schema.optionalKey(Schema.Boolean),
  versions: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, VersionInfoSchema))),
})

export type VersionDataSchema = Schema.Schema.Type<typeof VersionDataSchema>

export const ErrorMatcherSchema = Schema.Struct({
  body_field: Schema.optionalKey(Schema.String),
  body_value: Schema.optionalKey(Schema.String),
  flag: Schema.optionalKey(Schema.String),
  message_pattern: Schema.optionalKey(Schema.String),
})

export type ErrorMatcherSchema = Schema.Schema.Type<typeof ErrorMatcherSchema>

export const ErrorResponseSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  message: Schema.optionalKey(Schema.String),
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  template: Schema.optionalKey(Schema.String),
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ErrorOverrideSchema = Schema.Struct({
  match: Schema.optionalKey(ErrorMatcherSchema),
  response: Schema.optionalKey(ErrorResponseSchema),
})

export type ErrorOverrideSchema = Schema.Schema.Type<typeof ErrorOverrideSchema>

export const APIDefinitionSchema = Schema.Struct({
  CORS: Schema.optionalKey(CORSConfigSchema),
  active: Schema.optionalKey(Schema.Boolean),
  allowed_ips: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  analytics_plugin: Schema.optionalKey(AnalyticsPluginConfigSchema),
  api_id: Schema.optionalKey(Schema.String),
  auth: Schema.optionalKey(AuthConfigSchema),
  auth_configs: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, AuthConfigSchema))),
  auth_provider: Schema.optionalKey(AuthProviderMetaSchema),
  base_identity_provided_by: Schema.optionalKey(Schema.String),
  basic_auth: Schema.optionalKey(
    Schema.Struct({
      body_password_regexp: Schema.optionalKey(Schema.String),
      body_user_regexp: Schema.optionalKey(Schema.String),
      cache_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      disable_caching: Schema.optionalKey(Schema.Boolean),
      extract_from_body: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  blacklisted_ips: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  cache_options: Schema.optionalKey(CacheOptionsSchema),
  certificate_pinning_disabled: Schema.optionalKey(Schema.Boolean),
  certificates: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  client_certificates: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  config_data: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  config_data_disabled: Schema.optionalKey(Schema.Boolean),
  custom_middleware: Schema.optionalKey(MiddlewareSectionSchema),
  custom_middleware_bundle: Schema.optionalKey(Schema.String),
  custom_middleware_bundle_disabled: Schema.optionalKey(Schema.Boolean),
  custom_plugin_auth_enabled: Schema.optionalKey(Schema.Boolean),
  definition: Schema.optionalKey(VersionDefinitionSchema),
  detailed_tracing: Schema.optionalKey(Schema.Boolean),
  disable_quota: Schema.optionalKey(Schema.Boolean),
  disable_rate_limit: Schema.optionalKey(Schema.Boolean),
  do_not_track: Schema.optionalKey(Schema.Boolean),
  domain: Schema.optionalKey(Schema.String),
  domain_disabled: Schema.optionalKey(Schema.Boolean),
  dont_set_quota_on_create: Schema.optionalKey(Schema.Boolean),
  enable_batch_request_support: Schema.optionalKey(Schema.Boolean),
  enable_context_vars: Schema.optionalKey(Schema.Boolean),
  enable_coprocess_auth: Schema.optionalKey(Schema.Boolean),
  enable_detailed_recording: Schema.optionalKey(Schema.Boolean),
  enable_ip_blacklisting: Schema.optionalKey(Schema.Boolean),
  enable_ip_whitelisting: Schema.optionalKey(Schema.Boolean),
  enable_jwt: Schema.optionalKey(Schema.Boolean),
  enable_proxy_protocol: Schema.optionalKey(Schema.Boolean),
  enable_signature_checking: Schema.optionalKey(Schema.Boolean),
  event_handlers: Schema.optionalKey(EventHandlerMetaConfigSchema),
  expiration: Schema.optionalKey(Schema.String),
  expire_analytics_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  external_oauth: Schema.optionalKey(ExternalOAuthSchema),
  global_rate_limit: Schema.optionalKey(GlobalRateLimitSchema),
  graphql: Schema.optionalKey(GraphQLConfigSchema),
  hmac_allowed_algorithms: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  hmac_allowed_clock_skew: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.String),
  idp_client_id_mapping_disabled: Schema.optionalKey(Schema.Boolean),
  internal: Schema.optionalKey(Schema.Boolean),
  is_oas: Schema.optionalKey(Schema.Boolean),
  jwt_client_base_field: Schema.optionalKey(Schema.String),
  jwt_default_policies: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  jwt_expires_at_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  jwt_identity_base_field: Schema.optionalKey(Schema.String),
  jwt_issued_at_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  jwt_not_before_validation_skew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  jwt_policy_field_name: Schema.optionalKey(Schema.String),
  jwt_scope_claim_name: Schema.optionalKey(Schema.String),
  jwt_scope_to_policy_mapping: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
  ),
  jwt_signing_method: Schema.optionalKey(Schema.String),
  jwt_skip_kid: Schema.optionalKey(Schema.Boolean),
  jwt_source: Schema.optionalKey(Schema.String),
  listen_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  notifications: Schema.optionalKey(NotificationsManagerSchema),
  oauth_meta: Schema.optionalKey(
    Schema.Struct({
      allowed_access_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      allowed_authorize_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      auth_login_redirect: Schema.optionalKey(Schema.String),
    }),
  ),
  openid_options: Schema.optionalKey(OpenIDOptionsSchema),
  org_id: Schema.optionalKey(Schema.String),
  pinned_public_keys: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
  ),
  protocol: Schema.optionalKey(Schema.String),
  proxy: Schema.optionalKey(ProxyConfigSchema),
  request_signing: Schema.optionalKey(RequestSigningMetaSchema),
  response_processors: Schema.optionalKey(Schema.NullOr(Schema.Array(ResponseProcessorSchema))),
  scopes: Schema.optionalKey(ScopesSchema),
  session_lifetime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  session_lifetime_respects_key_expiration: Schema.optionalKey(Schema.Boolean),
  session_provider: Schema.optionalKey(SessionProviderMetaSchema),
  slug: Schema.optionalKey(Schema.String),
  strip_auth_data: Schema.optionalKey(Schema.Boolean),
  tag_headers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['Default', 'v1']],
    }),
  ),
  tags_disabled: Schema.optionalKey(Schema.Boolean),
  upstream_certificates: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
  ),
  upstream_certificates_disabled: Schema.optionalKey(Schema.Boolean),
  uptime_tests: Schema.optionalKey(UptimeTestsSchema),
  use_basic_auth: Schema.optionalKey(Schema.Boolean),
  use_go_plugin_auth: Schema.optionalKey(Schema.Boolean),
  use_keyless: Schema.optionalKey(Schema.Boolean),
  use_mutual_tls_auth: Schema.optionalKey(Schema.Boolean),
  use_oauth2: Schema.optionalKey(Schema.Boolean),
  use_openid: Schema.optionalKey(Schema.Boolean),
  use_standard_auth: Schema.optionalKey(Schema.Boolean),
  version_data: Schema.optionalKey(VersionDataSchema),
  error_overrides: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Array(ErrorOverrideSchema))),
  ),
  error_overrides_disabled: Schema.optionalKey(Schema.Boolean),
})

export type APIDefinitionSchema = Schema.Schema.Type<typeof APIDefinitionSchema>

export const RateLimitSmoothingSchema = Schema.NullOr(
  Schema.Struct({
    delay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    enabled: Schema.optionalKey(Schema.Boolean),
    step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    trigger: Schema.optionalKey(Schema.Number),
  }),
)

export type RateLimitSmoothingSchema = Schema.Schema.Type<typeof RateLimitSmoothingSchema>

export const APILimitSchema = Schema.Struct({
  max_query_depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  per: Schema.optionalKey(Schema.Number),
  quota_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quota_remaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quota_renewal_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quota_renews: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rate: Schema.optionalKey(Schema.Number),
  smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
  throttle_interval: Schema.optionalKey(Schema.Number),
  throttle_retry_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type APILimitSchema = Schema.Schema.Type<typeof APILimitSchema>

export const GraphqlTypeSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  name: Schema.optionalKey(Schema.String),
})

export type GraphqlTypeSchema = Schema.Schema.Type<typeof GraphqlTypeSchema>

export const BodyFieldMatchSchema = Schema.Struct({
  match_rx: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The regular expression the field's values are matched against. Empty places no constraint on the value.",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The field\'s path in gjson syntax, e.g. "customer.id".',
    }),
  ),
  reverse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Inverts the rule. With an empty match_rx, the field must be absent.',
    }),
  ),
}).annotate({ description: 'A rule applied to one field of a JSON request body.' })

export type BodyFieldMatchSchema = Schema.Schema.Type<typeof BodyFieldMatchSchema>

export const AccessConditionOptionsSchema = Schema.Struct({
  body_field_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Array(BodyFieldMatchSchema)).annotate({
      description:
        'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
      jsonSchemaExamples: [[{ match_rx: '^[0-9]+$', path: 'customer.id' }]],
    }),
  ),
  header_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)).annotate({
      description: 'Matches on request headers, keyed by header name.',
    }),
  ),
  path_part_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)).annotate({
      description: 'Matches on segments of the request path, keyed by rule name.',
    }),
  ),
  payload_matches: Schema.optionalKey(StringRegexMapSchema),
  query_val_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)).annotate({
      description: 'Matches on query string parameters, keyed by parameter name.',
      jsonSchemaExamples: [{ persnbr: { match_rx: '', reverse: true } }],
    }),
  ),
  request_context_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)).annotate({
      description: 'Matches on values set on the request by earlier middleware, keyed by name.',
    }),
  ),
  session_meta_matches: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, StringRegexMapSchema)).annotate({
      description: "Matches on the session's metadata, keyed by metadata key.",
    }),
  ),
}).annotate({
  description:
    'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
})

export type AccessConditionOptionsSchema = Schema.Schema.Type<typeof AccessConditionOptionsSchema>

export const AccessConditionSchema = Schema.Struct({
  on: Schema.optionalKey(
    Schema.Literals(['all', 'any', '']).annotate({
      description:
        'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
    }),
  ),
  options: Schema.optionalKey(AccessConditionOptionsSchema),
}).annotate({
  description:
    'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
})

export type AccessConditionSchema = Schema.Schema.Type<typeof AccessConditionSchema>

export const AccessSpecSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(AccessConditionSchema)).annotate({
      description:
        'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
    }),
  ),
  methods: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['GET', 'POST', 'DELETE', 'PUT']],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['anything/rate-limit-1-per-5'] }),
  ),
})

export type AccessSpecSchema = Schema.Schema.Type<typeof AccessSpecSchema>

export const RateLimitType2Schema = Schema.Struct({
  per: Schema.optionalKey(Schema.Number),
  rate: Schema.optionalKey(Schema.Number),
  smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
})

export type RateLimitType2Schema = Schema.Schema.Type<typeof RateLimitType2Schema>

export const EndpointMethodSchema = Schema.Struct({
  limit: Schema.optionalKey(RateLimitType2Schema),
  name: Schema.optionalKey(Schema.String),
})

export type EndpointMethodSchema = Schema.Schema.Type<typeof EndpointMethodSchema>

export const EndpointMethodsSchema = Schema.Array(EndpointMethodSchema)

export type EndpointMethodsSchema = Schema.Schema.Type<typeof EndpointMethodsSchema>

export const EndpointSchema = Schema.Struct({
  methods: Schema.optionalKey(EndpointMethodsSchema),
  path: Schema.optionalKey(Schema.String),
})

export type EndpointSchema = Schema.Schema.Type<typeof EndpointSchema>

export const EndpointsSchema = Schema.Array(EndpointSchema)

export type EndpointsSchema = Schema.Schema.Type<typeof EndpointsSchema>

export const FieldLimitsSchema = Schema.Struct({
  max_query_depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type FieldLimitsSchema = Schema.Schema.Type<typeof FieldLimitsSchema>

export const FieldAccessDefinitionSchema = Schema.Struct({
  field_name: Schema.optionalKey(Schema.String),
  limits: Schema.optionalKey(FieldLimitsSchema),
  type_name: Schema.optionalKey(Schema.String),
})

export type FieldAccessDefinitionSchema = Schema.Schema.Type<typeof FieldAccessDefinitionSchema>

export const AccessDefinitionSchema = Schema.Struct({
  allowance_scope: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['d371b83b249845a2497ab9a947fd6210'] }),
  ),
  allowed_types: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphqlTypeSchema))),
  allowed_urls: Schema.optionalKey(Schema.NullOr(Schema.Array(AccessSpecSchema))),
  api_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['d1dfc6a927a046c54c0ed470f19757cc'] }),
  ),
  api_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Rate Limit Proxy API'] }),
  ),
  disable_introspection: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  endpoints: Schema.optionalKey(EndpointsSchema),
  field_access_rights: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldAccessDefinitionSchema))),
  limit: Schema.optionalKey(APILimitSchema),
  restricted_types: Schema.optionalKey(Schema.NullOr(Schema.Array(GraphqlTypeSchema))),
  versions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['Default', 'v2']],
    }),
  ),
})

export type AccessDefinitionSchema = Schema.Schema.Type<typeof AccessDefinitionSchema>

export const AllowanceSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  ignoreCase: Schema.optionalKey(Schema.Boolean),
})

export type AllowanceSchema = Schema.Schema.Type<typeof AllowanceSchema>

export const ApiAllKeysSchema = Schema.Struct({
  keys: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type ApiAllKeysSchema = Schema.Schema.Type<typeof ApiAllKeysSchema>

export const ApiModifyKeySuccessSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['modified'] })),
  key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['b13d928b9972bd18'] })),
  key_hash: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
})

export type ApiModifyKeySuccessSchema = Schema.Schema.Type<typeof ApiModifyKeySuccessSchema>

export const ApiStatusMessageSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type ApiStatusMessageSchema = Schema.Schema.Type<typeof ApiStatusMessageSchema>

export const AuthSourceSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
})

export type AuthSourceSchema = Schema.Schema.Type<typeof AuthSourceSchema>

export const AuthSourcesSchema = Schema.Struct({
  cookie: Schema.optionalKey(AuthSourceSchema),
  header: Schema.optionalKey(AuthSourceSchema),
  query: Schema.optionalKey(AuthSourceSchema),
})

export type AuthSourcesSchema = Schema.Schema.Type<typeof AuthSourcesSchema>

export const IDExtractorConfigSchema = Schema.Struct({
  formParamName: Schema.optionalKey(Schema.String),
  headerName: Schema.optionalKey(Schema.String),
  regexp: Schema.optionalKey(Schema.String),
  regexpMatchIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xPathExp: Schema.optionalKey(Schema.String),
})

export type IDExtractorConfigSchema = Schema.Schema.Type<typeof IDExtractorConfigSchema>

export const IDExtractorSchema = Schema.Struct({
  config: Schema.optionalKey(IDExtractorConfigSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(Schema.String),
  with: Schema.optionalKey(Schema.String),
})

export type IDExtractorSchema = Schema.Schema.Type<typeof IDExtractorSchema>

export const AuthenticationPluginSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  functionName: Schema.optionalKey(Schema.String),
  idExtractor: Schema.optionalKey(IDExtractorSchema),
  path: Schema.optionalKey(Schema.String),
  rawBodyOnly: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationPluginSchema = Schema.Schema.Type<typeof AuthenticationPluginSchema>

export const CustomPluginAuthenticationSchema = Schema.Struct({
  AuthSources: Schema.optionalKey(AuthSourcesSchema),
  config: Schema.optionalKey(AuthenticationPluginSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type CustomPluginAuthenticationSchema = Schema.Schema.Type<
  typeof CustomPluginAuthenticationSchema
>

export const HMACSchema = Schema.Struct({
  AuthSources: Schema.optionalKey(AuthSourcesSchema),
  allowedAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  allowedClockSkew: Schema.optionalKey(Schema.Number),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type HMACSchema = Schema.Schema.Type<typeof HMACSchema>

export const ClientToPolicySchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  policyId: Schema.optionalKey(Schema.String),
})

export type ClientToPolicySchema = Schema.Schema.Type<typeof ClientToPolicySchema>

export const ProviderType2Schema = Schema.Struct({
  clientToPolicyMapping: Schema.optionalKey(Schema.Array(ClientToPolicySchema)),
  issuer: Schema.optionalKey(Schema.String),
})

export type ProviderType2Schema = Schema.Schema.Type<typeof ProviderType2Schema>

export const ScopeToPolicySchema = Schema.Struct({
  policyId: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
})

export type ScopeToPolicySchema = Schema.Schema.Type<typeof ScopeToPolicySchema>

export const ScopesType2Schema = Schema.Struct({
  claimName: Schema.optionalKey(Schema.String),
  scopeToPolicyMapping: Schema.optionalKey(Schema.Array(ScopeToPolicySchema)),
})

export type ScopesType2Schema = Schema.Schema.Type<typeof ScopesType2Schema>

export const OIDCSchema = Schema.Struct({
  AuthSources: Schema.optionalKey(AuthSourcesSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  providers: Schema.optionalKey(Schema.Array(ProviderType2Schema)),
  scopes: Schema.optionalKey(ScopesType2Schema),
  segregateByClientId: Schema.optionalKey(Schema.Boolean),
})

export type OIDCSchema = Schema.Schema.Type<typeof OIDCSchema>

export const SecuritySchemesSchema = Schema.Record(Schema.String, Schema.Unknown)

export type SecuritySchemesSchema = Schema.Schema.Type<typeof SecuritySchemesSchema>

export const AuthenticationSchema = Schema.Struct({
  baseIdentityProvider: Schema.optionalKey(Schema.String),
  custom: Schema.optionalKey(CustomPluginAuthenticationSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  hmac: Schema.optionalKey(HMACSchema),
  oidc: Schema.optionalKey(OIDCSchema),
  securitySchemes: Schema.optionalKey(SecuritySchemesSchema),
  stripAuthorizationData: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationSchema = Schema.Schema.Type<typeof AuthenticationSchema>

export const BasicAuthDataSchema = Schema.Struct({
  hash_type: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
})

export type BasicAuthDataSchema = Schema.Schema.Type<typeof BasicAuthDataSchema>

export const HttpHeaderSchema = Schema.Record(Schema.String, Schema.Array(Schema.String))

export type HttpHeaderSchema = Schema.Schema.Type<typeof HttpHeaderSchema>

export const BatchReplyUnitSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  headers: Schema.optionalKey(HttpHeaderSchema),
  relative_url: Schema.optionalKey(Schema.String),
})

export type BatchReplyUnitSchema = Schema.Schema.Type<typeof BatchReplyUnitSchema>

export const RequestDefinitionSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  method: Schema.optionalKey(Schema.String),
  relative_url: Schema.optionalKey(Schema.String),
})

export type RequestDefinitionSchema = Schema.Schema.Type<typeof RequestDefinitionSchema>

export const BatchRequestStructureSchema = Schema.Struct({
  requests: Schema.optionalKey(Schema.NullOr(Schema.Array(RequestDefinitionSchema))),
  suppress_parallel_execution: Schema.optionalKey(Schema.Boolean),
})

export type BatchRequestStructureSchema = Schema.Schema.Type<typeof BatchRequestStructureSchema>

export const BooleanQueryParamSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [true] })

export type BooleanQueryParamSchema = Schema.Schema.Type<typeof BooleanQueryParamSchema>

export const CORSSchema = Schema.Struct({
  allowCredentials: Schema.optionalKey(Schema.Boolean),
  allowedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  allowedMethods: Schema.optionalKey(Schema.Array(Schema.String)),
  allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  exposedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  maxAge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  optionsPassthrough: Schema.optionalKey(Schema.Boolean),
})

export type CORSSchema = Schema.Schema.Type<typeof CORSSchema>

export const CacheSchema = Schema.Struct({
  cacheAllSafeRequests: Schema.optionalKey(Schema.Boolean),
  cacheByHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  cacheResponseCodes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  controlTTLHeaderName: Schema.optionalKey(Schema.String),
  enableUpstreamCacheControl: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CacheSchema = Schema.Schema.Type<typeof CacheSchema>

export const CachePluginSchema = Schema.Struct({
  cacheByRegex: Schema.optionalKey(Schema.String),
  cacheResponseCodes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  enabled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CachePluginSchema = Schema.Schema.Type<typeof CachePluginSchema>

export const PinnedPublicKeySchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String),
  publicKeys: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type PinnedPublicKeySchema = Schema.Schema.Type<typeof PinnedPublicKeySchema>

export const PinnedPublicKeysSchema = Schema.NullOr(Schema.Array(PinnedPublicKeySchema))

export type PinnedPublicKeysSchema = Schema.Schema.Type<typeof PinnedPublicKeysSchema>

export const CertificatePinningSchema = Schema.Struct({
  domainToPublicKeysMapping: Schema.optionalKey(PinnedPublicKeysSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type CertificatePinningSchema = Schema.Schema.Type<typeof CertificatePinningSchema>

export const PkixNameSchema = Schema.Struct({})

export type PkixNameSchema = Schema.Schema.Type<typeof PkixNameSchema>

export const CertsCertificateMetaSchema = Schema.Struct({
  dns_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['.*tyk.io']] }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90'],
    }),
  ),
  has_private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      ],
    }),
  ),
  is_ca: Schema.optionalKey(Schema.Boolean),
  issuer: Schema.optionalKey(PkixNameSchema),
  not_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2034-03-26T08:46:37Z'] }),
  ),
  not_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-03-25T08:46:37Z'] }),
  ),
  subject: Schema.optionalKey(PkixNameSchema),
})

export type CertsCertificateMetaSchema = Schema.Schema.Type<typeof CertsCertificateMetaSchema>

export const CircuitBreakerSchema = Schema.Struct({
  coolDownPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
  halfOpenStateEnabled: Schema.optionalKey(Schema.Boolean),
  sampleSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  threshold: Schema.optionalKey(Schema.Number),
})

export type CircuitBreakerSchema = Schema.Schema.Type<typeof CircuitBreakerSchema>

export const ClientCertificatesSchema = Schema.Struct({
  allowlist: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type ClientCertificatesSchema = Schema.Schema.Type<typeof ClientCertificatesSchema>

export const ContextVariablesSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type ContextVariablesSchema = Schema.Schema.Type<typeof ContextVariablesSchema>

export const CustomPluginSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  functionName: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  rawBodyOnly: Schema.optionalKey(Schema.Boolean),
  requireSession: Schema.optionalKey(Schema.Boolean),
})

export type CustomPluginSchema = Schema.Schema.Type<typeof CustomPluginSchema>

export const CustomPluginsSchema = Schema.Array(CustomPluginSchema)

export type CustomPluginsSchema = Schema.Schema.Type<typeof CustomPluginsSchema>

export const DetailedActivityLogsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type DetailedActivityLogsSchema = Schema.Schema.Type<typeof DetailedActivityLogsSchema>

export const DetailedTracingSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type DetailedTracingSchema = Schema.Schema.Type<typeof DetailedTracingSchema>

export const DomainSchema = Schema.Struct({
  certificates: Schema.optionalKey(Schema.Array(Schema.String)),
  enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
})

export type DomainSchema = Schema.Schema.Type<typeof DomainSchema>

export const DomainToCertificateSchema = Schema.Struct({
  certificate: Schema.optionalKey(Schema.String),
  domain: Schema.optionalKey(Schema.String),
})

export type DomainToCertificateSchema = Schema.Schema.Type<typeof DomainToCertificateSchema>

export const EndpointPostPluginSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  functionName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type EndpointPostPluginSchema = Schema.Schema.Type<typeof EndpointPostPluginSchema>

export const EndpointPostPluginsSchema = Schema.Array(EndpointPostPluginSchema)

export type EndpointPostPluginsSchema = Schema.Schema.Type<typeof EndpointPostPluginsSchema>

export const EnforceTimeoutSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EnforceTimeoutSchema = Schema.Schema.Type<typeof EnforceTimeoutSchema>

export const EventHandlerSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  trigger: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type EventHandlerSchema = Schema.Schema.Type<typeof EventHandlerSchema>

export const EventHandlersSchema = Schema.Array(EventHandlerSchema)

export type EventHandlersSchema = Schema.Schema.Type<typeof EventHandlersSchema>

export const FromOASExamplesSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  contentType: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  exampleName: Schema.optionalKey(Schema.String),
})

export type FromOASExamplesSchema = Schema.Schema.Type<typeof FromOASExamplesSchema>

export const GatewayTagsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type GatewayTagsSchema = Schema.Schema.Type<typeof GatewayTagsSchema>

export const PluginBundleSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  path: Schema.optionalKey(Schema.String),
})

export type PluginBundleSchema = Schema.Schema.Type<typeof PluginBundleSchema>

export const PluginConfigDataSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
})

export type PluginConfigDataSchema = Schema.Schema.Type<typeof PluginConfigDataSchema>

export const PluginConfigSchema = Schema.Struct({
  bundle: Schema.optionalKey(PluginBundleSchema),
  data: Schema.optionalKey(PluginConfigDataSchema),
  driver: Schema.optionalKey(Schema.String),
})

export type PluginConfigSchema = Schema.Schema.Type<typeof PluginConfigSchema>

export const PostAuthenticationPluginSchema = Schema.Struct({
  plugins: Schema.optionalKey(CustomPluginsSchema),
})

export type PostAuthenticationPluginSchema = Schema.Schema.Type<
  typeof PostAuthenticationPluginSchema
>

export const PostPluginSchema = Schema.Struct({ plugins: Schema.optionalKey(CustomPluginsSchema) })

export type PostPluginSchema = Schema.Schema.Type<typeof PostPluginSchema>

export const PrePluginSchema = Schema.Struct({ plugins: Schema.optionalKey(CustomPluginsSchema) })

export type PrePluginSchema = Schema.Schema.Type<typeof PrePluginSchema>

export const ResponsePluginSchema = Schema.Struct({
  plugins: Schema.optionalKey(CustomPluginsSchema),
})

export type ResponsePluginSchema = Schema.Schema.Type<typeof ResponsePluginSchema>

export const TrafficLogsSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type TrafficLogsSchema = Schema.Schema.Type<typeof TrafficLogsSchema>

export const HeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type HeaderSchema = Schema.Schema.Type<typeof HeaderSchema>

export const HeadersSchema = Schema.Array(HeaderSchema)

export type HeadersSchema = Schema.Schema.Type<typeof HeadersSchema>

export const TransformHeadersSchema = Schema.Struct({
  add: Schema.optionalKey(HeadersSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  remove: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TransformHeadersSchema = Schema.Schema.Type<typeof TransformHeadersSchema>

export const GlobalSchema = Schema.Struct({
  cache: Schema.optionalKey(CacheSchema),
  contextVariables: Schema.optionalKey(ContextVariablesSchema),
  cors: Schema.optionalKey(CORSSchema),
  pluginConfig: Schema.optionalKey(PluginConfigSchema),
  postAuthenticationPlugin: Schema.optionalKey(PostAuthenticationPluginSchema),
  postAuthenticationPlugins: Schema.optionalKey(CustomPluginsSchema),
  postPlugin: Schema.optionalKey(PostPluginSchema),
  postPlugins: Schema.optionalKey(CustomPluginsSchema),
  prePlugin: Schema.optionalKey(PrePluginSchema),
  prePlugins: Schema.optionalKey(CustomPluginsSchema),
  responsePlugin: Schema.optionalKey(ResponsePluginSchema),
  responsePlugins: Schema.optionalKey(CustomPluginsSchema),
  trafficLogs: Schema.optionalKey(TrafficLogsSchema),
  transformRequestHeaders: Schema.optionalKey(TransformHeadersSchema),
  transformResponseHeaders: Schema.optionalKey(TransformHeadersSchema),
})

export type GlobalSchema = Schema.Schema.Type<typeof GlobalSchema>

export const GraphAccessDefinitionSchema = Schema.Struct({})

export type GraphAccessDefinitionSchema = Schema.Schema.Type<typeof GraphAccessDefinitionSchema>

export const HealthCheckItemSchema = Schema.Struct({
  componentId: Schema.optionalKey(Schema.String),
  componentType: Schema.optionalKey(Schema.String),
  output: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['pass', 'fail', 'warn'])),
  time: Schema.optionalKey(Schema.String),
})

export type HealthCheckItemSchema = Schema.Schema.Type<typeof HealthCheckItemSchema>

export const HealthCheckResponseSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Record(Schema.String, HealthCheckItemSchema)),
  output: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['pass', 'fail', 'warn'])),
  version: Schema.optionalKey(Schema.String),
})

export type HealthCheckResponseSchema = Schema.Schema.Type<typeof HealthCheckResponseSchema>

export const StateSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  internal: Schema.optionalKey(Schema.Boolean),
})

export type StateSchema = Schema.Schema.Type<typeof StateSchema>

export const VersionToIDSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type VersionToIDSchema = Schema.Schema.Type<typeof VersionToIDSchema>

export const VersioningSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  fallbackToDefault: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  stripVersioningData: Schema.optionalKey(Schema.Boolean),
  urlVersioningPattern: Schema.optionalKey(Schema.String),
  versions: Schema.optionalKey(Schema.NullOr(Schema.Array(VersionToIDSchema))),
})

export type VersioningSchema = Schema.Schema.Type<typeof VersioningSchema>

export const InfoSchema = Schema.Struct({
  dbId: Schema.optionalKey(Schema.String),
  expiration: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  orgId: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(StateSchema),
  versioning: Schema.optionalKey(VersioningSchema),
})

export type InfoSchema = Schema.Schema.Type<typeof InfoSchema>

export const InternalSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type InternalSchema = Schema.Schema.Type<typeof InternalSchema>

export const JWTDataSchema = Schema.Struct({ secret: Schema.optionalKey(Schema.String) })

export type JWTDataSchema = Schema.Schema.Type<typeof JWTDataSchema>

export const ListenPathSchema = Schema.Struct({
  strip: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
})

export type ListenPathSchema = Schema.Schema.Type<typeof ListenPathSchema>

export const TrackEndpointSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type TrackEndpointSchema = Schema.Schema.Type<typeof TrackEndpointSchema>

export const MockResponseSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
  fromOASExamples: Schema.optionalKey(FromOASExamplesSchema),
  headers: Schema.optionalKey(HeadersSchema),
})

export type MockResponseSchema = Schema.Schema.Type<typeof MockResponseSchema>

export const RateLimitEndpointSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  per: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type RateLimitEndpointSchema = Schema.Schema.Type<typeof RateLimitEndpointSchema>

export const RequestSizeLimitSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type RequestSizeLimitSchema = Schema.Schema.Type<typeof RequestSizeLimitSchema>

export const TransformBodySchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  format: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})

export type TransformBodySchema = Schema.Schema.Type<typeof TransformBodySchema>

export const TransformRequestMethodSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  toMethod: Schema.optionalKey(Schema.String),
})

export type TransformRequestMethodSchema = Schema.Schema.Type<typeof TransformRequestMethodSchema>

export const URLRewriteRuleSchema = Schema.Struct({
  in: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  negate: Schema.optionalKey(Schema.Boolean),
  pattern: Schema.optionalKey(Schema.String),
})

export type URLRewriteRuleSchema = Schema.Schema.Type<typeof URLRewriteRuleSchema>

export const URLRewriteTriggerSchema = Schema.Struct({
  condition: Schema.optionalKey(Schema.String),
  rewriteTo: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(Schema.Array(URLRewriteRuleSchema)),
})

export type URLRewriteTriggerSchema = Schema.Schema.Type<typeof URLRewriteTriggerSchema>

export const URLRewriteSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  pattern: Schema.optionalKey(Schema.String),
  rewriteTo: Schema.optionalKey(Schema.String),
  triggers: Schema.optionalKey(Schema.Array(URLRewriteTriggerSchema)),
})

export type URLRewriteSchema = Schema.Schema.Type<typeof URLRewriteSchema>

export const ValidateRequestSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  errorResponseCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ValidateRequestSchema = Schema.Schema.Type<typeof ValidateRequestSchema>

export const VirtualEndpointSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  functionName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  proxyOnError: Schema.optionalKey(Schema.Boolean),
  requireSession: Schema.optionalKey(Schema.Boolean),
})

export type VirtualEndpointSchema = Schema.Schema.Type<typeof VirtualEndpointSchema>

export const OperationSchema = Schema.Struct({
  allow: Schema.optionalKey(AllowanceSchema),
  block: Schema.optionalKey(AllowanceSchema),
  cache: Schema.optionalKey(CachePluginSchema),
  circuitBreaker: Schema.optionalKey(CircuitBreakerSchema),
  doNotTrackEndpoint: Schema.optionalKey(TrackEndpointSchema),
  enforceTimeout: Schema.optionalKey(EnforceTimeoutSchema),
  ignoreAuthentication: Schema.optionalKey(AllowanceSchema),
  internal: Schema.optionalKey(InternalSchema),
  mockResponse: Schema.optionalKey(MockResponseSchema),
  postPlugins: Schema.optionalKey(EndpointPostPluginsSchema),
  rateLimit: Schema.optionalKey(RateLimitEndpointSchema),
  requestSizeLimit: Schema.optionalKey(RequestSizeLimitSchema),
  trackEndpoint: Schema.optionalKey(TrackEndpointSchema),
  transformRequestBody: Schema.optionalKey(TransformBodySchema),
  transformRequestHeaders: Schema.optionalKey(TransformHeadersSchema),
  transformRequestMethod: Schema.optionalKey(TransformRequestMethodSchema),
  transformResponseBody: Schema.optionalKey(TransformBodySchema),
  transformResponseHeaders: Schema.optionalKey(TransformHeadersSchema),
  urlRewrite: Schema.optionalKey(URLRewriteSchema),
  validateRequest: Schema.optionalKey(ValidateRequestSchema),
  virtualEndpoint: Schema.optionalKey(VirtualEndpointSchema),
})

export type OperationSchema = Schema.Schema.Type<typeof OperationSchema>

export const OperationsSchema = Schema.Record(Schema.String, OperationSchema)

export type OperationsSchema = Schema.Schema.Type<typeof OperationsSchema>

export const MiddlewareSchema = Schema.Struct({
  global: Schema.optionalKey(GlobalSchema),
  operations: Schema.optionalKey(OperationsSchema),
})

export type MiddlewareSchema = Schema.Schema.Type<typeof MiddlewareSchema>

export const MonitorSchema = Schema.Struct({
  trigger_limits: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({ jsonSchemaExamples: [[80, 60, 50]] }),
  ),
})

export type MonitorSchema = Schema.Schema.Type<typeof MonitorSchema>

export const MutualTLSSchema = Schema.Struct({
  domainToCertificateMapping: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DomainToCertificateSchema)),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type MutualTLSSchema = Schema.Schema.Type<typeof MutualTLSSchema>

export const NewClientRequestSchema = Schema.Struct({
  api_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['keyless'] })),
  client_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2a06b398c17f46908de3dffcb71ef87b'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['google client login'] }),
  ),
  meta_data: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  policy_id: Schema.optionalKey(Schema.String),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://httpbin.org/ip'] }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'],
    }),
  ),
})

export type NewClientRequestSchema = Schema.Schema.Type<typeof NewClientRequestSchema>

export const OASSchemaResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(Schema.Unknown),
  status: Schema.optionalKey(Schema.String),
})

export type OASSchemaResponseSchema = Schema.Schema.Type<typeof OASSchemaResponseSchema>

export const OAuthClientTokenSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OAuthClientTokenSchema = Schema.Schema.Type<typeof OAuthClientTokenSchema>

export const PaginationStatusSchema = Schema.Struct({
  page_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PaginationStatusSchema = Schema.Schema.Type<typeof PaginationStatusSchema>

export const PaginatedOAuthClientTokensSchema = Schema.Struct({
  Pagination: Schema.optionalKey(PaginationStatusSchema),
  Tokens: Schema.optionalKey(Schema.NullOr(Schema.Array(OAuthClientTokenSchema))),
})

export type PaginatedOAuthClientTokensSchema = Schema.Schema.Type<
  typeof PaginatedOAuthClientTokensSchema
>

export const PolicyPartitionsSchema = Schema.Struct({
  acl: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  complexity: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  per_api: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  quota: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  rate_limit: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type PolicyPartitionsSchema = Schema.Schema.Type<typeof PolicyPartitionsSchema>

export const PolicySchema = Schema.Struct({
  _id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5ead7120575961000181867e'] }),
  ),
  access_rights: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, AccessDefinitionSchema)),
  ),
  active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enable_http_signature_validation: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  graphql_access_rights: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, GraphAccessDefinitionSchema)),
  ),
  hmac_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5ead7120575961000181867e'] }),
  ),
  is_inactive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  key_expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  last_updated: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1655965189'] })),
  max_query_depth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [-1] }),
  ),
  meta_data: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore Policy'] }),
  ),
  org_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5e9d9544a1dcd60001d0ed20'] }),
  ),
  partitions: Schema.optionalKey(PolicyPartitionsSchema),
  per: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [60] })),
  post_expiry_action: Schema.optionalKey(
    Schema.Literals(['retain', 'delete']).annotate({
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      jsonSchemaExamples: ['delete'],
    }),
  ),
  post_expiry_grace_period: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        jsonSchemaExamples: [0],
      }),
  ),
  quota_max: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [-1] }),
  ),
  quota_renewal_rate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [3600] }),
  ),
  rate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
  smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
  tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  throttle_interval: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-1] })),
  throttle_retry_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [-1] }),
  ),
})

export type PolicySchema = Schema.Schema.Type<typeof PolicySchema>

export const PolicyUpdateObjSchema = Schema.Struct({
  apply_policies: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  policy: Schema.optionalKey(Schema.String),
})

export type PolicyUpdateObjSchema = Schema.Schema.Type<typeof PolicyUpdateObjSchema>

export const RateLimitSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  per: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type RateLimitSchema = Schema.Schema.Type<typeof RateLimitSchema>

export const ServerSchema = Schema.Struct({
  authentication: Schema.optionalKey(AuthenticationSchema),
  clientCertificates: Schema.optionalKey(ClientCertificatesSchema),
  customDomain: Schema.optionalKey(DomainSchema),
  detailedActivityLogs: Schema.optionalKey(DetailedActivityLogsSchema),
  detailedTracing: Schema.optionalKey(DetailedTracingSchema),
  eventHandlers: Schema.optionalKey(EventHandlersSchema),
  gatewayTags: Schema.optionalKey(GatewayTagsSchema),
  listenPath: Schema.optionalKey(ListenPathSchema),
})

export type ServerSchema = Schema.Schema.Type<typeof ServerSchema>

export const ServiceDiscoveryCacheSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ServiceDiscoveryCacheSchema = Schema.Schema.Type<typeof ServiceDiscoveryCacheSchema>

export const ServiceDiscoverySchema = Schema.Struct({
  cache: Schema.optionalKey(ServiceDiscoveryCacheSchema),
  cacheTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  dataPath: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  endpointReturnsList: Schema.optionalKey(Schema.Boolean),
  parentDataPath: Schema.optionalKey(Schema.String),
  portDataPath: Schema.optionalKey(Schema.String),
  queryEndpoint: Schema.optionalKey(Schema.String),
  targetPath: Schema.optionalKey(Schema.String),
  useNestedQuery: Schema.optionalKey(Schema.Boolean),
  useTargetList: Schema.optionalKey(Schema.Boolean),
})

export type ServiceDiscoverySchema = Schema.Schema.Type<typeof ServiceDiscoverySchema>

export const SessionStateSchema = Schema.Struct({
  access_rights: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, AccessDefinitionSchema)),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['portal-developer@example.org'] }),
  ),
  allowance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
  apply_policies: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['641c15dd0fffb800010197bf']],
    }),
  ),
  apply_policy_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      jsonSchemaExamples: ['641c15dd0fffb800010197bf'],
      jsonSchemaDeprecated: true,
    }),
  ),
  basic_auth_data: Schema.optionalKey(BasicAuthDataSchema),
  certificate: Schema.optionalKey(Schema.String),
  data_expires: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  date_created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-03-13T03:56:46.568042549Z'] }),
  ),
  enable_detail_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'deprecated use enable_detailed_recording going forward instead',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  enable_detailed_recording: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  ),
  enable_http_signature_validation: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  expires: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1712895619] }),
  ),
  hmac_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  hmac_string: Schema.optionalKey(Schema.String),
  id_extractor_deadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  is_inactive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  jwt_data: Schema.optionalKey(JWTDataSchema),
  last_check: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  last_updated: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] })),
  max_query_depth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [-1] }),
  ),
  meta_data: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      jsonSchemaExamples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }],
    }),
  ),
  monitor: Schema.optionalKey(MonitorSchema),
  oauth_client_id: Schema.optionalKey(Schema.String),
  oauth_keys: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  org_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5e9d9544a1dcd60001d0ed20'] }),
  ),
  per: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
  post_expiry_action: Schema.optionalKey(
    Schema.Literals(['retain', 'delete']).annotate({
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      jsonSchemaExamples: ['delete'],
    }),
  ),
  post_expiry_grace_period: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        jsonSchemaExamples: [0],
      }),
  ),
  quota_max: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [20000] }),
  ),
  quota_remaining: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [20000] }),
  ),
  quota_renewal_rate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [31556952] }),
  ),
  quota_renews: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1710302205] }),
  ),
  rate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  rsa_certificate_id: Schema.optionalKey(Schema.String),
  session_lifetime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['edge', 'edge-eu']],
    }),
  ),
  throttle_interval: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  throttle_retry_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
  ),
})

export type SessionStateSchema = Schema.Schema.Type<typeof SessionStateSchema>

export const TestSchema = Schema.Struct({
  serviceDiscovery: Schema.optionalKey(ServiceDiscoverySchema),
})

export type TestSchema = Schema.Schema.Type<typeof TestSchema>

export const TraceHttpRequestSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(HttpHeaderSchema),
  method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GET'] })),
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/keyless-test/'] })),
})

export type TraceHttpRequestSchema = Schema.Schema.Type<typeof TraceHttpRequestSchema>

export const UpstreamSchema = Schema.Struct({
  certificatePinning: Schema.optionalKey(CertificatePinningSchema),
  mutualTLS: Schema.optionalKey(MutualTLSSchema),
  rateLimit: Schema.optionalKey(RateLimitSchema),
  serviceDiscovery: Schema.optionalKey(ServiceDiscoverySchema),
  test: Schema.optionalKey(TestSchema),
  url: Schema.optionalKey(Schema.String),
})

export type UpstreamSchema = Schema.Schema.Type<typeof UpstreamSchema>

export const XTykAPIGatewaySchema = Schema.Struct({
  info: Schema.optionalKey(InfoSchema),
  middleware: Schema.optionalKey(MiddlewareSchema),
  server: Schema.optionalKey(ServerSchema),
  upstream: Schema.optionalKey(UpstreamSchema),
})

export type XTykAPIGatewaySchema = Schema.Schema.Type<typeof XTykAPIGatewaySchema>

export const TykVendorExtensionSchema = Schema.Struct({
  'x-tyk-api-gateway': Schema.optionalKey(XTykAPIGatewaySchema),
})

export type TykVendorExtensionSchema = Schema.Schema.Type<typeof TykVendorExtensionSchema>

export const TraceRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

export type TraceRequestSchema = Schema.Schema.Type<typeof TraceRequestSchema>

export const TraceResponseSchema = Schema.Struct({
  logs: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"level":"warning","msg":"Legacy path detected! Upgrade to extended....',
      ],
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
  response: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
      ],
    }),
  ),
})

export type TraceResponseSchema = Schema.Schema.Type<typeof TraceResponseSchema>

export const VersionMetaSchema = Schema.Struct({
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2026-03-26 09:00'] }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['keyless'] })),
  internal: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isDefaultVersion: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Tyk Test Keyless API'] }),
  ),
  versionName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v2'] })),
})

export type VersionMetaSchema = Schema.Schema.Type<typeof VersionMetaSchema>

export const VersionMetasSchema = Schema.Struct({
  apis: Schema.optionalKey(Schema.NullOr(Schema.Array(VersionMetaSchema))),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['success'] })),
})

export type VersionMetasSchema = Schema.Schema.Type<typeof VersionMetasSchema>
