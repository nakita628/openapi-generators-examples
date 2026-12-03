import * as z from 'zod'

export const CertsCertificateBasicsSchema = z.object({
  dns_names: z.array(z.string()).nullable().exactOptional(),
  has_private: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  is_ca: z.boolean().exactOptional(),
  issuer_cn: z.string().exactOptional(),
  not_after: z.iso.datetime({ offset: true }).exactOptional(),
  not_before: z.iso.datetime({ offset: true }).exactOptional(),
  subject_cn: z.string().exactOptional(),
})

export type CertsCertificateBasicsSchema = z.infer<typeof CertsCertificateBasicsSchema>

export const APIAllCertificateBasicsSchema = z.object({
  certs: z.array(CertsCertificateBasicsSchema).nullable().exactOptional(),
})

export type APIAllCertificateBasicsSchema = z.infer<typeof APIAllCertificateBasicsSchema>

export const APIAllCertificatesSchema = z.object({
  certs: z.array(z.string()).nullable().exactOptional(),
})

export type APIAllCertificatesSchema = z.infer<typeof APIAllCertificatesSchema>

export const APICertificateStatusMessageSchema = z.object({
  id: z
    .string()
    .meta({
      examples: [
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      ],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['Certificate added'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['ok'] })
    .exactOptional(),
})

export type APICertificateStatusMessageSchema = z.infer<typeof APICertificateStatusMessageSchema>

export const CORSConfigSchema = z.object({
  allow_credentials: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  allowed_headers: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['Origin', 'Accept', 'Content-Type', 'Authorization']] })
    .exactOptional(),
  allowed_methods: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['GET', 'HEAD', 'POST']] })
    .exactOptional(),
  allowed_origins: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['https://*.foo.com']] })
    .exactOptional(),
  debug: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  enable: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  exposed_headers: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['Accept', 'Content-Type']] })
    .exactOptional(),
  max_age: z
    .int()
    .meta({ examples: [24] })
    .exactOptional(),
  options_passthrough: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type CORSConfigSchema = z.infer<typeof CORSConfigSchema>

export const AnalyticsPluginConfigSchema = z.object({
  enable: z.boolean().exactOptional(),
  func_name: z.string().exactOptional(),
  plugin_path: z.string().exactOptional(),
})

export type AnalyticsPluginConfigSchema = z.infer<typeof AnalyticsPluginConfigSchema>

export const SignatureConfigSchema = z.object({
  algorithm: z.string().exactOptional(),
  allowed_clock_skew: z.int().exactOptional(),
  error_code: z.int().exactOptional(),
  error_message: z.string().exactOptional(),
  header: z.string().exactOptional(),
  param_name: z.string().exactOptional(),
  secret: z.string().exactOptional(),
  use_param: z.boolean().exactOptional(),
})

export type SignatureConfigSchema = z.infer<typeof SignatureConfigSchema>

export const AuthConfigSchema = z.object({
  auth_header_name: z
    .string()
    .meta({ examples: ['Authorization'] })
    .exactOptional(),
  cookie_name: z.string().exactOptional(),
  disable_header: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  param_name: z.string().exactOptional(),
  signature: SignatureConfigSchema.exactOptional(),
  use_certificate: z.boolean().exactOptional(),
  use_cookie: z.boolean().exactOptional(),
  use_param: z.boolean().exactOptional(),
  validate_signature: z.boolean().exactOptional(),
})

export type AuthConfigSchema = z.infer<typeof AuthConfigSchema>

export const AuthProviderMetaSchema = z.object({
  meta: z.record(z.string(), z.any()).nullable().exactOptional(),
  name: z.string().exactOptional(),
  storage_engine: z.string().exactOptional(),
})

export type AuthProviderMetaSchema = z.infer<typeof AuthProviderMetaSchema>

export const CacheOptionsSchema = z.object({
  cache_all_safe_requests: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  cache_by_headers: z.array(z.string()).nullable().exactOptional(),
  cache_control_ttl_header: z.string().exactOptional(),
  cache_response_codes: z.array(z.int()).nullable().exactOptional(),
  cache_timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [60] })
    .exactOptional(),
  enable_cache: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  enable_upstream_cache_control: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type CacheOptionsSchema = z.infer<typeof CacheOptionsSchema>

export const MiddlewareDefinitionSchema = z.object({
  disabled: z.boolean().exactOptional(),
  name: z
    .string()
    .meta({ examples: ['PreMiddlewareFunction'] })
    .exactOptional(),
  path: z.string().exactOptional(),
  raw_body_only: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  require_session: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type MiddlewareDefinitionSchema = z.infer<typeof MiddlewareDefinitionSchema>

export const MiddlewareIdExtractorSchema = z.object({
  disabled: z.boolean().exactOptional(),
  extract_from: z.string().exactOptional(),
  extract_with: z.string().exactOptional(),
  extractor_config: z.record(z.string(), z.any()).nullable().exactOptional(),
})

export type MiddlewareIdExtractorSchema = z.infer<typeof MiddlewareIdExtractorSchema>

export const MiddlewareSectionSchema = z.object({
  auth_check: MiddlewareDefinitionSchema.exactOptional(),
  driver: z.string().exactOptional(),
  id_extractor: MiddlewareIdExtractorSchema.exactOptional(),
  post: z.array(MiddlewareDefinitionSchema).nullable().exactOptional(),
  post_key_auth: z.array(MiddlewareDefinitionSchema).nullable().exactOptional(),
  pre: z.array(MiddlewareDefinitionSchema).nullable().exactOptional(),
  response: z.array(MiddlewareDefinitionSchema).nullable().exactOptional(),
})

export type MiddlewareSectionSchema = z.infer<typeof MiddlewareSectionSchema>

export const VersionDefinitionSchema = z.object({
  default: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  fallback_to_default: z.boolean().exactOptional(),
  key: z
    .string()
    .meta({ examples: ['x-api-version'] })
    .exactOptional(),
  location: z
    .string()
    .meta({ examples: ['header'] })
    .exactOptional(),
  name: z.string().exactOptional(),
  strip_path: z.boolean().exactOptional(),
  strip_versioning_data: z.boolean().exactOptional(),
  url_versioning_pattern: z.string().exactOptional(),
  versions: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type VersionDefinitionSchema = z.infer<typeof VersionDefinitionSchema>

export const EventHandlerTriggerConfigSchema = z.object({
  handler_meta: z.record(z.string(), z.any()).nullable().exactOptional(),
  handler_name: z.string().exactOptional(),
})

export type EventHandlerTriggerConfigSchema = z.infer<typeof EventHandlerTriggerConfigSchema>

export const EventHandlerMetaConfigSchema = z.object({
  events: z.record(z.string(), z.array(EventHandlerTriggerConfigSchema)).nullable().exactOptional(),
})

export type EventHandlerMetaConfigSchema = z.infer<typeof EventHandlerMetaConfigSchema>

export const IntrospectionCacheSchema = z.object({
  enabled: z.boolean().exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IntrospectionCacheSchema = z.infer<typeof IntrospectionCacheSchema>

export const IntrospectionSchema = z.object({
  cache: IntrospectionCacheSchema.exactOptional(),
  client_id: z.string().exactOptional(),
  client_secret: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  identity_base_field: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type IntrospectionSchema = z.infer<typeof IntrospectionSchema>

export const JWTValidationSchema = z.object({
  enabled: z.boolean().exactOptional(),
  expires_at_validation_skew: z.int().min(0).exactOptional(),
  identity_base_field: z.string().exactOptional(),
  issued_at_validation_skew: z.int().min(0).exactOptional(),
  not_before_validation_skew: z.int().min(0).exactOptional(),
  signing_method: z.string().exactOptional(),
  source: z.string().exactOptional(),
})

export type JWTValidationSchema = z.infer<typeof JWTValidationSchema>

export const ProviderSchema = z.object({
  introspection: IntrospectionSchema.exactOptional(),
  jwt: JWTValidationSchema.exactOptional(),
})

export type ProviderSchema = z.infer<typeof ProviderSchema>

export const ExternalOAuthSchema = z.object({
  enabled: z.boolean().exactOptional(),
  providers: z.array(ProviderSchema).nullable().exactOptional(),
})

export type ExternalOAuthSchema = z.infer<typeof ExternalOAuthSchema>

export const GlobalRateLimitSchema = z.object({
  disabled: z.boolean().exactOptional(),
  per: z.number().exactOptional(),
  rate: z.number().exactOptional(),
})

export type GlobalRateLimitSchema = z.infer<typeof GlobalRateLimitSchema>

export const GraphQLTypeFieldsSchema = z.object({
  fields: z.array(z.string()).nullable().exactOptional(),
  type: z.string().exactOptional(),
})

export type GraphQLTypeFieldsSchema = z.infer<typeof GraphQLTypeFieldsSchema>

export const GraphQLEngineDataSourceSchema = z.object({
  config: z.any().exactOptional(),
  internal: z.boolean().exactOptional(),
  kind: z.string().exactOptional(),
  name: z.string().exactOptional(),
  root_fields: z.array(GraphQLTypeFieldsSchema).nullable().exactOptional(),
})

export type GraphQLEngineDataSourceSchema = z.infer<typeof GraphQLEngineDataSourceSchema>

export const GraphQLFieldConfigSchema = z.object({
  disable_default_mapping: z.boolean().exactOptional(),
  field_name: z.string().exactOptional(),
  path: z.array(z.string()).nullable().exactOptional(),
  type_name: z.string().exactOptional(),
})

export type GraphQLFieldConfigSchema = z.infer<typeof GraphQLFieldConfigSchema>

export const UDGGlobalHeaderSchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type UDGGlobalHeaderSchema = z.infer<typeof UDGGlobalHeaderSchema>

export const GraphQLEngineConfigSchema = z.object({
  data_sources: z.array(GraphQLEngineDataSourceSchema).nullable().exactOptional(),
  field_configs: z.array(GraphQLFieldConfigSchema).nullable().exactOptional(),
  global_headers: z.array(UDGGlobalHeaderSchema).nullable().exactOptional(),
})

export type GraphQLEngineConfigSchema = z.infer<typeof GraphQLEngineConfigSchema>

export const GraphQLIntrospectionConfigSchema = z.object({ disabled: z.boolean().exactOptional() })

export type GraphQLIntrospectionConfigSchema = z.infer<typeof GraphQLIntrospectionConfigSchema>

export const GraphQLPlaygroundSchema = z.object({
  enabled: z.boolean().exactOptional(),
  path: z.string().exactOptional(),
})

export type GraphQLPlaygroundSchema = z.infer<typeof GraphQLPlaygroundSchema>

export const GraphQLProxyFeaturesConfigSchema = z.object({
  use_immutable_headers: z.boolean().exactOptional(),
})

export type GraphQLProxyFeaturesConfigSchema = z.infer<typeof GraphQLProxyFeaturesConfigSchema>

export const RequestHeadersRewriteConfigSchema = z.object({
  remove: z.boolean().exactOptional(),
  value: z.string().exactOptional(),
})

export type RequestHeadersRewriteConfigSchema = z.infer<typeof RequestHeadersRewriteConfigSchema>

export const GraphQLResponseExtensionsSchema = z.object({
  on_error_forwarding: z.boolean().exactOptional(),
})

export type GraphQLResponseExtensionsSchema = z.infer<typeof GraphQLResponseExtensionsSchema>

export const GraphQLProxyConfigSchema = z.object({
  auth_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  features: GraphQLProxyFeaturesConfigSchema.exactOptional(),
  request_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  request_headers_rewrite: z
    .record(z.string(), RequestHeadersRewriteConfigSchema)
    .nullable()
    .exactOptional(),
  subscription_type: z.string().exactOptional(),
  use_response_extensions: GraphQLResponseExtensionsSchema.exactOptional(),
})

export type GraphQLProxyConfigSchema = z.infer<typeof GraphQLProxyConfigSchema>

export const GraphQLSubgraphConfigSchema = z.object({ sdl: z.string().exactOptional() })

export type GraphQLSubgraphConfigSchema = z.infer<typeof GraphQLSubgraphConfigSchema>

export const GraphQLSubgraphEntitySchema = z.object({
  api_id: z.string().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  name: z.string().exactOptional(),
  sdl: z.string().exactOptional(),
  subscription_type: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type GraphQLSubgraphEntitySchema = z.infer<typeof GraphQLSubgraphEntitySchema>

export const GraphQLSupergraphConfigSchema = z.object({
  disable_query_batching: z.boolean().exactOptional(),
  global_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  merged_sdl: z.string().exactOptional(),
  subgraphs: z.array(GraphQLSubgraphEntitySchema).nullable().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type GraphQLSupergraphConfigSchema = z.infer<typeof GraphQLSupergraphConfigSchema>

export const DatasourceSourceConfigSchema = z.object({
  data_source_config: z.any().exactOptional(),
  kind: z.string().exactOptional(),
})

export type DatasourceSourceConfigSchema = z.infer<typeof DatasourceSourceConfigSchema>

export const DatasourceMappingConfigurationSchema = z.object({
  disabled: z.boolean().exactOptional(),
  path: z.string().exactOptional(),
})

export type DatasourceMappingConfigurationSchema = z.infer<
  typeof DatasourceMappingConfigurationSchema
>

export const DatasourceTypeFieldConfigurationSchema = z.object({
  data_source: DatasourceSourceConfigSchema.exactOptional(),
  field_name: z.string().exactOptional(),
  mapping: DatasourceMappingConfigurationSchema.exactOptional(),
  type_name: z.string().exactOptional(),
})

export type DatasourceTypeFieldConfigurationSchema = z.infer<
  typeof DatasourceTypeFieldConfigurationSchema
>

export const GraphQLConfigSchema = z.object({
  enabled: z.boolean().exactOptional(),
  engine: GraphQLEngineConfigSchema.exactOptional(),
  execution_mode: z
    .enum(['proxyOnly', 'executionEngine', 'subgraph', 'supergraph', ''])
    .exactOptional(),
  introspection: GraphQLIntrospectionConfigSchema.exactOptional(),
  last_schema_update: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  playground: GraphQLPlaygroundSchema.exactOptional(),
  proxy: GraphQLProxyConfigSchema.exactOptional(),
  schema: z.string().exactOptional(),
  subgraph: GraphQLSubgraphConfigSchema.exactOptional(),
  supergraph: GraphQLSupergraphConfigSchema.exactOptional(),
  type_field_configurations: z
    .array(DatasourceTypeFieldConfigurationSchema)
    .nullable()
    .exactOptional(),
  version: z.enum(['1', '2', '']).exactOptional(),
})

export type GraphQLConfigSchema = z.infer<typeof GraphQLConfigSchema>

export const NotificationsManagerSchema = z.object({
  oauth_on_keychange_url: z.string().exactOptional(),
  shared_secret: z.string().exactOptional(),
})

export type NotificationsManagerSchema = z.infer<typeof NotificationsManagerSchema>

export const OIDProviderConfigSchema = z.object({
  client_ids: z.record(z.string(), z.string()).nullable().exactOptional(),
  issuer: z.string().exactOptional(),
})

export type OIDProviderConfigSchema = z.infer<typeof OIDProviderConfigSchema>

export const OpenIDOptionsSchema = z.object({
  providers: z.array(OIDProviderConfigSchema).nullable().exactOptional(),
  segregate_by_client: z.boolean().exactOptional(),
})

export type OpenIDOptionsSchema = z.infer<typeof OpenIDOptionsSchema>

export const ServiceDiscoveryConfigurationSchema = z.object({
  cache_disabled: z.boolean().exactOptional(),
  cache_timeout: z.int().exactOptional(),
  data_path: z.string().exactOptional(),
  endpoint_returns_list: z.boolean().exactOptional(),
  parent_data_path: z.string().exactOptional(),
  port_data_path: z.string().exactOptional(),
  query_endpoint: z.string().exactOptional(),
  target_path: z.string().exactOptional(),
  use_discovery_service: z.boolean().exactOptional(),
  use_nested_query: z.boolean().exactOptional(),
  use_target_list: z.boolean().exactOptional(),
})

export type ServiceDiscoveryConfigurationSchema = z.infer<
  typeof ServiceDiscoveryConfigurationSchema
>

export const ProxyConfigSchema = z.object({
  check_host_against_uptime_tests: z.boolean().exactOptional(),
  disable_strip_slash: z.boolean().exactOptional(),
  enable_load_balancing: z.boolean().exactOptional(),
  listen_path: z
    .string()
    .meta({ examples: ['/relative-path-examples/'] })
    .exactOptional(),
  preserve_host_header: z.boolean().exactOptional(),
  service_discovery: ServiceDiscoveryConfigurationSchema.exactOptional(),
  strip_listen_path: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  target_list: z.array(z.string()).nullable().exactOptional(),
  target_url: z
    .string()
    .meta({ examples: ['https://httpbin.org/'] })
    .exactOptional(),
  transport: z
    .object({
      proxy_url: z.string().exactOptional(),
      ssl_ciphers: z.array(z.string()).nullable().exactOptional(),
      ssl_force_common_name_check: z.boolean().exactOptional(),
      ssl_insecure_skip_verify: z.boolean().exactOptional(),
      ssl_max_version: z.int().min(0).exactOptional(),
      ssl_min_version: z.int().min(0).exactOptional(),
    })
    .exactOptional(),
})

export type ProxyConfigSchema = z.infer<typeof ProxyConfigSchema>

export const RequestSigningMetaSchema = z.object({
  algorithm: z.string().exactOptional(),
  certificate_id: z.string().exactOptional(),
  header_list: z.array(z.string()).nullable().exactOptional(),
  is_enabled: z.boolean().exactOptional(),
  key_id: z.string().exactOptional(),
  secret: z.string().exactOptional(),
  signature_header: z.string().exactOptional(),
})

export type RequestSigningMetaSchema = z.infer<typeof RequestSigningMetaSchema>

export const ResponseProcessorSchema = z.object({
  name: z.string().exactOptional(),
  options: z.any().exactOptional(),
})

export type ResponseProcessorSchema = z.infer<typeof ResponseProcessorSchema>

export const ScopeClaimSchema = z.object({
  scope_claim_name: z.string().exactOptional(),
  scope_to_policy: z.record(z.string(), z.string()).exactOptional(),
})

export type ScopeClaimSchema = z.infer<typeof ScopeClaimSchema>

export const ScopesSchema = z.object({
  jwt: ScopeClaimSchema.exactOptional(),
  oidc: ScopeClaimSchema.exactOptional(),
})

export type ScopesSchema = z.infer<typeof ScopesSchema>

export const SessionProviderMetaSchema = z.object({
  meta: z.record(z.string(), z.any()).nullable().exactOptional(),
  name: z.string().exactOptional(),
  storage_engine: z.string().exactOptional(),
})

export type SessionProviderMetaSchema = z.infer<typeof SessionProviderMetaSchema>

export const CheckCommandSchema = z.object({
  message: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type CheckCommandSchema = z.infer<typeof CheckCommandSchema>

export const HostCheckObjectSchema = z.object({
  body: z.string().exactOptional(),
  commands: z.array(CheckCommandSchema).nullable().exactOptional(),
  enable_proxy_protocol: z.boolean().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  method: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  timeout: z.int().exactOptional(),
  url: z.string().exactOptional(),
})

export type HostCheckObjectSchema = z.infer<typeof HostCheckObjectSchema>

export const UptimeTestsConfigSchema = z.object({
  expire_utime_after: z.int().exactOptional(),
  recheck_wait: z.int().exactOptional(),
  service_discovery: ServiceDiscoveryConfigurationSchema.exactOptional(),
})

export type UptimeTestsConfigSchema = z.infer<typeof UptimeTestsConfigSchema>

export const UptimeTestsSchema = z.object({
  check_list: z.array(HostCheckObjectSchema).nullable().exactOptional(),
  config: UptimeTestsConfigSchema.exactOptional(),
})

export type UptimeTestsSchema = z.infer<typeof UptimeTestsSchema>

export const CacheMetaSchema = z.object({
  cache_key_regex: z.string().exactOptional(),
  cache_response_codes: z.array(z.int()).nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CacheMetaSchema = z.infer<typeof CacheMetaSchema>

export const EndpointMethodMetaSchema = z.object({
  action: z.enum(['no_action', 'reply']).exactOptional(),
  code: z.int().exactOptional(),
  data: z.string().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type EndpointMethodMetaSchema = z.infer<typeof EndpointMethodMetaSchema>

export const EndPointMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  ignore_case: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  method_actions: z.record(z.string(), EndpointMethodMetaSchema).exactOptional(),
  path: z.string().exactOptional(),
})

export type EndPointMetaSchema = z.infer<typeof EndPointMetaSchema>

export const CircuitBreakerMetaSchema = z.object({
  disable_half_open_state: z.boolean().exactOptional(),
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  return_to_service_after: z.int().exactOptional(),
  samples: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  threshold_percent: z.number().exactOptional(),
})

export type CircuitBreakerMetaSchema = z.infer<typeof CircuitBreakerMetaSchema>

export const TrackEndpointMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type TrackEndpointMetaSchema = z.infer<typeof TrackEndpointMetaSchema>

export const GoPluginMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  func_name: z.string().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  plugin_path: z.string().exactOptional(),
})

export type GoPluginMetaSchema = z.infer<typeof GoPluginMetaSchema>

export const HardTimeoutMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  timeout: z.int().exactOptional(),
})

export type HardTimeoutMetaSchema = z.infer<typeof HardTimeoutMetaSchema>

export const InternalMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type InternalMetaSchema = z.infer<typeof InternalMetaSchema>

export const MethodTransformMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  to_method: z.string().exactOptional(),
})

export type MethodTransformMetaSchema = z.infer<typeof MethodTransformMetaSchema>

export const MockResponseMetaSchema = z.object({
  body: z.string().exactOptional(),
  code: z.int().exactOptional(),
  disabled: z.boolean().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  ignore_case: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type MockResponseMetaSchema = z.infer<typeof MockResponseMetaSchema>

export const PersistGraphQLMetaSchema = z.object({
  method: z.string().exactOptional(),
  operation: z.string().exactOptional(),
  path: z.string().exactOptional(),
  variables: z.record(z.string(), z.any()).nullable().exactOptional(),
})

export type PersistGraphQLMetaSchema = z.infer<typeof PersistGraphQLMetaSchema>

export const RateLimitMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  per: z.number().exactOptional(),
  rate: z.number().exactOptional(),
})

export type RateLimitMetaSchema = z.infer<typeof RateLimitMetaSchema>

export const RequestSizeMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  size_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RequestSizeMetaSchema = z.infer<typeof RequestSizeMetaSchema>

export const TemplateDataSchema = z.object({
  enable_session: z.boolean().exactOptional(),
  input_type: z.enum(['json', 'xml']).exactOptional(),
  template_mode: z.enum(['blob', 'file']).exactOptional(),
  template_source: z.string().exactOptional(),
})

export type TemplateDataSchema = z.infer<typeof TemplateDataSchema>

export const TemplateMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  template_data: TemplateDataSchema.exactOptional(),
})

export type TemplateMetaSchema = z.infer<typeof TemplateMetaSchema>

export const HeaderInjectionMetaSchema = z.object({
  act_on: z.boolean().exactOptional(),
  add_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  delete_headers: z.array(z.string()).nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type HeaderInjectionMetaSchema = z.infer<typeof HeaderInjectionMetaSchema>

export const TransformJQMetaSchema = z.object({
  filter: z.string().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type TransformJQMetaSchema = z.infer<typeof TransformJQMetaSchema>

export const StringRegexMapSchema = z.object({
  match_rx: z.string().exactOptional(),
  reverse: z.boolean().exactOptional(),
})

export type StringRegexMapSchema = z.infer<typeof StringRegexMapSchema>

export const RoutingTriggerOptionsSchema = z.object({
  header_matches: z.record(z.string(), StringRegexMapSchema).nullable().exactOptional(),
  path_part_matches: z.record(z.string(), StringRegexMapSchema).nullable().exactOptional(),
  payload_matches: StringRegexMapSchema.exactOptional(),
  query_val_matches: z.record(z.string(), StringRegexMapSchema).nullable().exactOptional(),
  request_context_matches: z.record(z.string(), StringRegexMapSchema).nullable().exactOptional(),
  session_meta_matches: z.record(z.string(), StringRegexMapSchema).nullable().exactOptional(),
})

export type RoutingTriggerOptionsSchema = z.infer<typeof RoutingTriggerOptionsSchema>

export const RoutingTriggerSchema = z.object({
  on: z.enum(['all', 'any']).exactOptional(),
  options: RoutingTriggerOptionsSchema.exactOptional(),
  rewrite_to: z.string().exactOptional(),
})

export type RoutingTriggerSchema = z.infer<typeof RoutingTriggerSchema>

export const URLRewriteMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  match_pattern: z.string().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  rewrite_to: z.string().exactOptional(),
  triggers: z.array(RoutingTriggerSchema).nullable().exactOptional(),
})

export type URLRewriteMetaSchema = z.infer<typeof URLRewriteMetaSchema>

export const ValidatePathMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  error_response_code: z.int().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  schema: z.record(z.string(), z.any()).nullable().exactOptional(),
  schema_b64: z.string().exactOptional(),
})

export type ValidatePathMetaSchema = z.infer<typeof ValidatePathMetaSchema>

export const ValidateRequestMetaSchema = z.object({
  enabled: z.boolean().exactOptional(),
  error_response_code: z.int().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type ValidateRequestMetaSchema = z.infer<typeof ValidateRequestMetaSchema>

export const VirtualMetaSchema = z.object({
  disabled: z.boolean().exactOptional(),
  function_source_type: z.enum(['blob', 'file']).exactOptional(),
  function_source_uri: z.string().exactOptional(),
  method: z.string().exactOptional(),
  path: z.string().exactOptional(),
  proxy_on_error: z.boolean().exactOptional(),
  response_function_name: z.string().exactOptional(),
  use_session: z.boolean().exactOptional(),
})

export type VirtualMetaSchema = z.infer<typeof VirtualMetaSchema>

export const ExtendedPathsSetSchema = z.object({
  advance_cache_config: z.array(CacheMetaSchema).exactOptional(),
  black_list: z.array(EndPointMetaSchema).exactOptional(),
  cache: z.array(z.string()).exactOptional(),
  circuit_breakers: z.array(CircuitBreakerMetaSchema).exactOptional(),
  do_not_track_endpoints: z.array(TrackEndpointMetaSchema).exactOptional(),
  go_plugin: z.array(GoPluginMetaSchema).exactOptional(),
  hard_timeouts: z.array(HardTimeoutMetaSchema).exactOptional(),
  ignored: z.array(EndPointMetaSchema).exactOptional(),
  internal: z.array(InternalMetaSchema).exactOptional(),
  method_transforms: z.array(MethodTransformMetaSchema).exactOptional(),
  mock_response: z.array(MockResponseMetaSchema).exactOptional(),
  persist_graphql: z.array(PersistGraphQLMetaSchema).nullable().exactOptional(),
  rate_limit: z.array(RateLimitMetaSchema).nullable().exactOptional(),
  size_limits: z.array(RequestSizeMetaSchema).exactOptional(),
  track_endpoints: z.array(TrackEndpointMetaSchema).exactOptional(),
  transform: z.array(TemplateMetaSchema).exactOptional(),
  transform_headers: z.array(HeaderInjectionMetaSchema).exactOptional(),
  transform_jq: z.array(TransformJQMetaSchema).exactOptional(),
  transform_jq_response: z.array(TransformJQMetaSchema).exactOptional(),
  transform_response: z.array(TemplateMetaSchema).exactOptional(),
  transform_response_headers: z.array(HeaderInjectionMetaSchema).exactOptional(),
  url_rewrites: z.array(URLRewriteMetaSchema).exactOptional(),
  validate_json: z.array(ValidatePathMetaSchema).exactOptional(),
  validate_request: z.array(ValidateRequestMetaSchema).exactOptional(),
  virtual: z.array(VirtualMetaSchema).exactOptional(),
  white_list: z.array(EndPointMetaSchema).exactOptional(),
})

export type ExtendedPathsSetSchema = z.infer<typeof ExtendedPathsSetSchema>

export const VersionInfoSchema = z.object({
  expires: z.string().exactOptional(),
  extended_paths: ExtendedPathsSetSchema.exactOptional(),
  global_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  global_headers_disabled: z.boolean().exactOptional(),
  global_headers_remove: z.array(z.string()).nullable().exactOptional(),
  global_response_headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  global_response_headers_disabled: z.boolean().exactOptional(),
  global_response_headers_remove: z.array(z.string()).nullable().exactOptional(),
  global_size_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignore_endpoint_case: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  override_target: z.string().exactOptional(),
  paths: z
    .object({
      black_list: z.array(z.string()).nullable().exactOptional(),
      ignored: z.array(z.string()).nullable().exactOptional(),
      white_list: z.array(z.string()).nullable().exactOptional(),
    })
    .exactOptional(),
  use_extended_paths: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type VersionInfoSchema = z.infer<typeof VersionInfoSchema>

export const VersionDataSchema = z.object({
  default_version: z.string().exactOptional(),
  not_versioned: z.boolean().exactOptional(),
  versions: z.record(z.string(), VersionInfoSchema).nullable().exactOptional(),
})

export type VersionDataSchema = z.infer<typeof VersionDataSchema>

export const ErrorMatcherSchema = z.object({
  body_field: z.string().exactOptional(),
  body_value: z.string().exactOptional(),
  flag: z.string().exactOptional(),
  message_pattern: z.string().exactOptional(),
})

export type ErrorMatcherSchema = z.infer<typeof ErrorMatcherSchema>

export const ErrorResponseSchema = z.object({
  body: z.string().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  message: z.string().exactOptional(),
  status_code: z.int().exactOptional(),
  template: z.string().exactOptional(),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const ErrorOverrideSchema = z.object({
  match: ErrorMatcherSchema.exactOptional(),
  response: ErrorResponseSchema.exactOptional(),
})

export type ErrorOverrideSchema = z.infer<typeof ErrorOverrideSchema>

export const APIDefinitionSchema = z.object({
  CORS: CORSConfigSchema.exactOptional(),
  active: z.boolean().exactOptional(),
  allowed_ips: z.array(z.string()).nullable().exactOptional(),
  analytics_plugin: AnalyticsPluginConfigSchema.exactOptional(),
  api_id: z.string().exactOptional(),
  auth: AuthConfigSchema.exactOptional(),
  auth_configs: z.record(z.string(), AuthConfigSchema).nullable().exactOptional(),
  auth_provider: AuthProviderMetaSchema.exactOptional(),
  base_identity_provided_by: z.string().exactOptional(),
  basic_auth: z
    .object({
      body_password_regexp: z.string().exactOptional(),
      body_user_regexp: z.string().exactOptional(),
      cache_ttl: z.int().exactOptional(),
      disable_caching: z.boolean().exactOptional(),
      extract_from_body: z.boolean().exactOptional(),
    })
    .exactOptional(),
  blacklisted_ips: z.array(z.string()).nullable().exactOptional(),
  cache_options: CacheOptionsSchema.exactOptional(),
  certificate_pinning_disabled: z.boolean().exactOptional(),
  certificates: z.array(z.string()).nullable().exactOptional(),
  client_certificates: z.array(z.string()).nullable().exactOptional(),
  config_data: z.record(z.string(), z.any()).nullable().exactOptional(),
  config_data_disabled: z.boolean().exactOptional(),
  custom_middleware: MiddlewareSectionSchema.exactOptional(),
  custom_middleware_bundle: z.string().exactOptional(),
  custom_middleware_bundle_disabled: z.boolean().exactOptional(),
  custom_plugin_auth_enabled: z.boolean().exactOptional(),
  definition: VersionDefinitionSchema.exactOptional(),
  detailed_tracing: z.boolean().exactOptional(),
  disable_quota: z.boolean().exactOptional(),
  disable_rate_limit: z.boolean().exactOptional(),
  do_not_track: z.boolean().exactOptional(),
  domain: z.string().exactOptional(),
  domain_disabled: z.boolean().exactOptional(),
  dont_set_quota_on_create: z.boolean().exactOptional(),
  enable_batch_request_support: z.boolean().exactOptional(),
  enable_context_vars: z.boolean().exactOptional(),
  enable_coprocess_auth: z.boolean().exactOptional(),
  enable_detailed_recording: z.boolean().exactOptional(),
  enable_ip_blacklisting: z.boolean().exactOptional(),
  enable_ip_whitelisting: z.boolean().exactOptional(),
  enable_jwt: z.boolean().exactOptional(),
  enable_proxy_protocol: z.boolean().exactOptional(),
  enable_signature_checking: z.boolean().exactOptional(),
  event_handlers: EventHandlerMetaConfigSchema.exactOptional(),
  expiration: z.string().exactOptional(),
  expire_analytics_after: z.int().exactOptional(),
  external_oauth: ExternalOAuthSchema.exactOptional(),
  global_rate_limit: GlobalRateLimitSchema.exactOptional(),
  graphql: GraphQLConfigSchema.exactOptional(),
  hmac_allowed_algorithms: z.array(z.string()).nullable().exactOptional(),
  hmac_allowed_clock_skew: z.number().exactOptional(),
  id: z.string().exactOptional(),
  idp_client_id_mapping_disabled: z.boolean().exactOptional(),
  internal: z.boolean().exactOptional(),
  is_oas: z.boolean().exactOptional(),
  jwt_client_base_field: z.string().exactOptional(),
  jwt_default_policies: z.array(z.string()).nullable().exactOptional(),
  jwt_expires_at_validation_skew: z.int().min(0).exactOptional(),
  jwt_identity_base_field: z.string().exactOptional(),
  jwt_issued_at_validation_skew: z.int().min(0).exactOptional(),
  jwt_not_before_validation_skew: z.int().min(0).exactOptional(),
  jwt_policy_field_name: z.string().exactOptional(),
  jwt_scope_claim_name: z.string().exactOptional(),
  jwt_scope_to_policy_mapping: z.record(z.string(), z.string()).nullable().exactOptional(),
  jwt_signing_method: z.string().exactOptional(),
  jwt_skip_kid: z.boolean().exactOptional(),
  jwt_source: z.string().exactOptional(),
  listen_port: z.int().exactOptional(),
  name: z.string().exactOptional(),
  notifications: NotificationsManagerSchema.exactOptional(),
  oauth_meta: z
    .object({
      allowed_access_types: z.array(z.string()).nullable().exactOptional(),
      allowed_authorize_types: z.array(z.string()).nullable().exactOptional(),
      auth_login_redirect: z.string().exactOptional(),
    })
    .exactOptional(),
  openid_options: OpenIDOptionsSchema.exactOptional(),
  org_id: z.string().exactOptional(),
  pinned_public_keys: z.record(z.string(), z.string()).nullable().exactOptional(),
  protocol: z.string().exactOptional(),
  proxy: ProxyConfigSchema.exactOptional(),
  request_signing: RequestSigningMetaSchema.exactOptional(),
  response_processors: z.array(ResponseProcessorSchema).nullable().exactOptional(),
  scopes: ScopesSchema.exactOptional(),
  session_lifetime: z.int().exactOptional(),
  session_lifetime_respects_key_expiration: z.boolean().exactOptional(),
  session_provider: SessionProviderMetaSchema.exactOptional(),
  slug: z.string().exactOptional(),
  strip_auth_data: z.boolean().exactOptional(),
  tag_headers: z.array(z.string()).nullable().exactOptional(),
  tags: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['Default', 'v1']] })
    .exactOptional(),
  tags_disabled: z.boolean().exactOptional(),
  upstream_certificates: z.record(z.string(), z.string()).nullable().exactOptional(),
  upstream_certificates_disabled: z.boolean().exactOptional(),
  uptime_tests: UptimeTestsSchema.exactOptional(),
  use_basic_auth: z.boolean().exactOptional(),
  use_go_plugin_auth: z.boolean().exactOptional(),
  use_keyless: z.boolean().exactOptional(),
  use_mutual_tls_auth: z.boolean().exactOptional(),
  use_oauth2: z.boolean().exactOptional(),
  use_openid: z.boolean().exactOptional(),
  use_standard_auth: z.boolean().exactOptional(),
  version_data: VersionDataSchema.exactOptional(),
  error_overrides: z.record(z.string(), z.array(ErrorOverrideSchema)).nullable().exactOptional(),
  error_overrides_disabled: z.boolean().exactOptional(),
})

export type APIDefinitionSchema = z.infer<typeof APIDefinitionSchema>

export const RateLimitSmoothingSchema = z
  .object({
    delay: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
    step: z.int().exactOptional(),
    threshold: z.int().exactOptional(),
    trigger: z.number().exactOptional(),
  })
  .nullable()

export type RateLimitSmoothingSchema = z.infer<typeof RateLimitSmoothingSchema>

export const APILimitSchema = z.object({
  max_query_depth: z.int().exactOptional(),
  per: z.number().exactOptional(),
  quota_max: z.int().exactOptional(),
  quota_remaining: z.int().exactOptional(),
  quota_renewal_rate: z.int().exactOptional(),
  quota_renews: z.int().exactOptional(),
  rate: z.number().exactOptional(),
  smoothing: RateLimitSmoothingSchema.exactOptional(),
  throttle_interval: z.number().exactOptional(),
  throttle_retry_limit: z.int().exactOptional(),
})

export type APILimitSchema = z.infer<typeof APILimitSchema>

export const GraphqlTypeSchema = z.object({
  fields: z.array(z.string()).nullable().exactOptional(),
  name: z.string().exactOptional(),
})

export type GraphqlTypeSchema = z.infer<typeof GraphqlTypeSchema>

export const BodyFieldMatchSchema = z
  .object({
    match_rx: z
      .string()
      .meta({
        description:
          "The regular expression the field's values are matched against. Empty places no constraint on the value.",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The field\'s path in gjson syntax, e.g. "customer.id".' })
      .exactOptional(),
    reverse: z
      .boolean()
      .meta({ description: 'Inverts the rule. With an empty match_rx, the field must be absent.' })
      .exactOptional(),
  })
  .meta({ description: 'A rule applied to one field of a JSON request body.' })

export type BodyFieldMatchSchema = z.infer<typeof BodyFieldMatchSchema>

export const AccessConditionOptionsSchema = z
  .object({
    body_field_matches: z
      .array(BodyFieldMatchSchema)
      .nullable()
      .meta({
        description:
          'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
        examples: [[{ match_rx: '^[0-9]+$', path: 'customer.id' }]],
      })
      .exactOptional(),
    header_matches: z
      .record(z.string(), StringRegexMapSchema)
      .nullable()
      .meta({ description: 'Matches on request headers, keyed by header name.' })
      .exactOptional(),
    path_part_matches: z
      .record(z.string(), StringRegexMapSchema)
      .nullable()
      .meta({ description: 'Matches on segments of the request path, keyed by rule name.' })
      .exactOptional(),
    payload_matches: StringRegexMapSchema.exactOptional(),
    query_val_matches: z
      .record(z.string(), StringRegexMapSchema)
      .nullable()
      .meta({
        description: 'Matches on query string parameters, keyed by parameter name.',
        examples: [{ persnbr: { match_rx: '', reverse: true } }],
      })
      .exactOptional(),
    request_context_matches: z
      .record(z.string(), StringRegexMapSchema)
      .nullable()
      .meta({
        description: 'Matches on values set on the request by earlier middleware, keyed by name.',
      })
      .exactOptional(),
    session_meta_matches: z
      .record(z.string(), StringRegexMapSchema)
      .nullable()
      .meta({ description: "Matches on the session's metadata, keyed by metadata key." })
      .exactOptional(),
  })
  .meta({
    description:
      'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
  })

export type AccessConditionOptionsSchema = z.infer<typeof AccessConditionOptionsSchema>

export const AccessConditionSchema = z
  .object({
    on: z
      .enum(['all', 'any', ''])
      .meta({
        description:
          'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
      })
      .exactOptional(),
    options: AccessConditionOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
  })

export type AccessConditionSchema = z.infer<typeof AccessConditionSchema>

export const AccessSpecSchema = z.object({
  conditions: z
    .array(AccessConditionSchema)
    .nullable()
    .meta({
      description:
        'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
    })
    .exactOptional(),
  methods: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['GET', 'POST', 'DELETE', 'PUT']] })
    .exactOptional(),
  url: z
    .string()
    .meta({ examples: ['anything/rate-limit-1-per-5'] })
    .exactOptional(),
})

export type AccessSpecSchema = z.infer<typeof AccessSpecSchema>

export const RateLimitType2Schema = z.object({
  per: z.number().exactOptional(),
  rate: z.number().exactOptional(),
  smoothing: RateLimitSmoothingSchema.exactOptional(),
})

export type RateLimitType2Schema = z.infer<typeof RateLimitType2Schema>

export const EndpointMethodSchema = z.object({
  limit: RateLimitType2Schema.exactOptional(),
  name: z.string().exactOptional(),
})

export type EndpointMethodSchema = z.infer<typeof EndpointMethodSchema>

export const EndpointMethodsSchema = z.array(EndpointMethodSchema)

export type EndpointMethodsSchema = z.infer<typeof EndpointMethodsSchema>

export const EndpointSchema = z.object({
  methods: EndpointMethodsSchema.exactOptional(),
  path: z.string().exactOptional(),
})

export type EndpointSchema = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z.array(EndpointSchema)

export type EndpointsSchema = z.infer<typeof EndpointsSchema>

export const FieldLimitsSchema = z.object({ max_query_depth: z.int().exactOptional() })

export type FieldLimitsSchema = z.infer<typeof FieldLimitsSchema>

export const FieldAccessDefinitionSchema = z.object({
  field_name: z.string().exactOptional(),
  limits: FieldLimitsSchema.exactOptional(),
  type_name: z.string().exactOptional(),
})

export type FieldAccessDefinitionSchema = z.infer<typeof FieldAccessDefinitionSchema>

export const AccessDefinitionSchema = z.object({
  allowance_scope: z
    .string()
    .meta({ examples: ['d371b83b249845a2497ab9a947fd6210'] })
    .exactOptional(),
  allowed_types: z.array(GraphqlTypeSchema).nullable().exactOptional(),
  allowed_urls: z.array(AccessSpecSchema).nullable().exactOptional(),
  api_id: z
    .string()
    .meta({ examples: ['d1dfc6a927a046c54c0ed470f19757cc'] })
    .exactOptional(),
  api_name: z
    .string()
    .meta({ examples: ['Rate Limit Proxy API'] })
    .exactOptional(),
  disable_introspection: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  endpoints: EndpointsSchema.exactOptional(),
  field_access_rights: z.array(FieldAccessDefinitionSchema).nullable().exactOptional(),
  limit: APILimitSchema.exactOptional(),
  restricted_types: z.array(GraphqlTypeSchema).nullable().exactOptional(),
  versions: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['Default', 'v2']] })
    .exactOptional(),
})

export type AccessDefinitionSchema = z.infer<typeof AccessDefinitionSchema>

export const AllowanceSchema = z.object({
  enabled: z.boolean().exactOptional(),
  ignoreCase: z.boolean().exactOptional(),
})

export type AllowanceSchema = z.infer<typeof AllowanceSchema>

export const ApiAllKeysSchema = z.object({ keys: z.array(z.string()).nullable().exactOptional() })

export type ApiAllKeysSchema = z.infer<typeof ApiAllKeysSchema>

export const ApiModifyKeySuccessSchema = z.object({
  action: z
    .string()
    .meta({ examples: ['modified'] })
    .exactOptional(),
  key: z
    .string()
    .meta({ examples: ['b13d928b9972bd18'] })
    .exactOptional(),
  key_hash: z.string().exactOptional(),
  status: z
    .string()
    .meta({ examples: ['ok'] })
    .exactOptional(),
})

export type ApiModifyKeySuccessSchema = z.infer<typeof ApiModifyKeySuccessSchema>

export const ApiStatusMessageSchema = z.object({
  message: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type ApiStatusMessageSchema = z.infer<typeof ApiStatusMessageSchema>

export const AuthSourceSchema = z.object({
  enabled: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type AuthSourceSchema = z.infer<typeof AuthSourceSchema>

export const AuthSourcesSchema = z.object({
  cookie: AuthSourceSchema.exactOptional(),
  header: AuthSourceSchema.exactOptional(),
  query: AuthSourceSchema.exactOptional(),
})

export type AuthSourcesSchema = z.infer<typeof AuthSourcesSchema>

export const IDExtractorConfigSchema = z.object({
  formParamName: z.string().exactOptional(),
  headerName: z.string().exactOptional(),
  regexp: z.string().exactOptional(),
  regexpMatchIndex: z.int().exactOptional(),
  xPathExp: z.string().exactOptional(),
})

export type IDExtractorConfigSchema = z.infer<typeof IDExtractorConfigSchema>

export const IDExtractorSchema = z.object({
  config: IDExtractorConfigSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  source: z.string().exactOptional(),
  with: z.string().exactOptional(),
})

export type IDExtractorSchema = z.infer<typeof IDExtractorSchema>

export const AuthenticationPluginSchema = z.object({
  enabled: z.boolean().exactOptional(),
  functionName: z.string().exactOptional(),
  idExtractor: IDExtractorSchema.exactOptional(),
  path: z.string().exactOptional(),
  rawBodyOnly: z.boolean().exactOptional(),
})

export type AuthenticationPluginSchema = z.infer<typeof AuthenticationPluginSchema>

export const CustomPluginAuthenticationSchema = z.object({
  AuthSources: AuthSourcesSchema.exactOptional(),
  config: AuthenticationPluginSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type CustomPluginAuthenticationSchema = z.infer<typeof CustomPluginAuthenticationSchema>

export const HMACSchema = z.object({
  AuthSources: AuthSourcesSchema.exactOptional(),
  allowedAlgorithms: z.array(z.string()).exactOptional(),
  allowedClockSkew: z.number().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type HMACSchema = z.infer<typeof HMACSchema>

export const ClientToPolicySchema = z.object({
  clientId: z.string().exactOptional(),
  policyId: z.string().exactOptional(),
})

export type ClientToPolicySchema = z.infer<typeof ClientToPolicySchema>

export const ProviderType2Schema = z.object({
  clientToPolicyMapping: z.array(ClientToPolicySchema).exactOptional(),
  issuer: z.string().exactOptional(),
})

export type ProviderType2Schema = z.infer<typeof ProviderType2Schema>

export const ScopeToPolicySchema = z.object({
  policyId: z.string().exactOptional(),
  scope: z.string().exactOptional(),
})

export type ScopeToPolicySchema = z.infer<typeof ScopeToPolicySchema>

export const ScopesType2Schema = z.object({
  claimName: z.string().exactOptional(),
  scopeToPolicyMapping: z.array(ScopeToPolicySchema).exactOptional(),
})

export type ScopesType2Schema = z.infer<typeof ScopesType2Schema>

export const OIDCSchema = z.object({
  AuthSources: AuthSourcesSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  providers: z.array(ProviderType2Schema).exactOptional(),
  scopes: ScopesType2Schema.exactOptional(),
  segregateByClientId: z.boolean().exactOptional(),
})

export type OIDCSchema = z.infer<typeof OIDCSchema>

export const SecuritySchemesSchema = z.record(z.string(), z.any())

export type SecuritySchemesSchema = z.infer<typeof SecuritySchemesSchema>

export const AuthenticationSchema = z.object({
  baseIdentityProvider: z.string().exactOptional(),
  custom: CustomPluginAuthenticationSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  hmac: HMACSchema.exactOptional(),
  oidc: OIDCSchema.exactOptional(),
  securitySchemes: SecuritySchemesSchema.exactOptional(),
  stripAuthorizationData: z.boolean().exactOptional(),
})

export type AuthenticationSchema = z.infer<typeof AuthenticationSchema>

export const BasicAuthDataSchema = z.object({
  hash_type: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type BasicAuthDataSchema = z.infer<typeof BasicAuthDataSchema>

export const HttpHeaderSchema = z.record(z.string(), z.array(z.string()))

export type HttpHeaderSchema = z.infer<typeof HttpHeaderSchema>

export const BatchReplyUnitSchema = z.object({
  body: z.string().exactOptional(),
  code: z.int().exactOptional(),
  headers: HttpHeaderSchema.exactOptional(),
  relative_url: z.string().exactOptional(),
})

export type BatchReplyUnitSchema = z.infer<typeof BatchReplyUnitSchema>

export const RequestDefinitionSchema = z.object({
  body: z.string().exactOptional(),
  headers: z.record(z.string(), z.string()).nullable().exactOptional(),
  method: z.string().exactOptional(),
  relative_url: z.string().exactOptional(),
})

export type RequestDefinitionSchema = z.infer<typeof RequestDefinitionSchema>

export const BatchRequestStructureSchema = z.object({
  requests: z.array(RequestDefinitionSchema).nullable().exactOptional(),
  suppress_parallel_execution: z.boolean().exactOptional(),
})

export type BatchRequestStructureSchema = z.infer<typeof BatchRequestStructureSchema>

export const BooleanQueryParamSchema = z.boolean().meta({ examples: [true] })

export type BooleanQueryParamSchema = z.infer<typeof BooleanQueryParamSchema>

export const CORSSchema = z.object({
  allowCredentials: z.boolean().exactOptional(),
  allowedHeaders: z.array(z.string()).exactOptional(),
  allowedMethods: z.array(z.string()).exactOptional(),
  allowedOrigins: z.array(z.string()).exactOptional(),
  debug: z.boolean().exactOptional(),
  enabled: z.boolean().exactOptional(),
  exposedHeaders: z.array(z.string()).exactOptional(),
  maxAge: z.int().exactOptional(),
  optionsPassthrough: z.boolean().exactOptional(),
})

export type CORSSchema = z.infer<typeof CORSSchema>

export const CacheSchema = z.object({
  cacheAllSafeRequests: z.boolean().exactOptional(),
  cacheByHeaders: z.array(z.string()).exactOptional(),
  cacheResponseCodes: z.array(z.int()).exactOptional(),
  controlTTLHeaderName: z.string().exactOptional(),
  enableUpstreamCacheControl: z.boolean().exactOptional(),
  enabled: z.boolean().exactOptional(),
  timeout: z.int().exactOptional(),
})

export type CacheSchema = z.infer<typeof CacheSchema>

export const CachePluginSchema = z.object({
  cacheByRegex: z.string().exactOptional(),
  cacheResponseCodes: z.array(z.int()).exactOptional(),
  enabled: z.boolean().exactOptional(),
  timeout: z.int().exactOptional(),
})

export type CachePluginSchema = z.infer<typeof CachePluginSchema>

export const PinnedPublicKeySchema = z.object({
  domain: z.string().exactOptional(),
  publicKeys: z.array(z.string()).nullable().exactOptional(),
})

export type PinnedPublicKeySchema = z.infer<typeof PinnedPublicKeySchema>

export const PinnedPublicKeysSchema = z.array(PinnedPublicKeySchema).nullable()

export type PinnedPublicKeysSchema = z.infer<typeof PinnedPublicKeysSchema>

export const CertificatePinningSchema = z.object({
  domainToPublicKeysMapping: PinnedPublicKeysSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type CertificatePinningSchema = z.infer<typeof CertificatePinningSchema>

export const PkixNameSchema = z.object({})

export type PkixNameSchema = z.infer<typeof PkixNameSchema>

export const CertsCertificateMetaSchema = z.object({
  dns_names: z
    .array(z.string())
    .meta({ examples: [['.*tyk.io']] })
    .exactOptional(),
  fingerprint: z
    .string()
    .meta({ examples: ['7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90'] })
    .exactOptional(),
  has_private: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      examples: [
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      ],
    })
    .exactOptional(),
  is_ca: z.boolean().exactOptional(),
  issuer: PkixNameSchema.exactOptional(),
  not_after: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2034-03-26T08:46:37Z'] })
    .exactOptional(),
  not_before: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2024-03-25T08:46:37Z'] })
    .exactOptional(),
  subject: PkixNameSchema.exactOptional(),
})

export type CertsCertificateMetaSchema = z.infer<typeof CertsCertificateMetaSchema>

export const CircuitBreakerSchema = z.object({
  coolDownPeriod: z.int().exactOptional(),
  enabled: z.boolean().exactOptional(),
  halfOpenStateEnabled: z.boolean().exactOptional(),
  sampleSize: z.int().exactOptional(),
  threshold: z.number().exactOptional(),
})

export type CircuitBreakerSchema = z.infer<typeof CircuitBreakerSchema>

export const ClientCertificatesSchema = z.object({
  allowlist: z.array(z.string()).nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type ClientCertificatesSchema = z.infer<typeof ClientCertificatesSchema>

export const ContextVariablesSchema = z.object({ enabled: z.boolean().exactOptional() })

export type ContextVariablesSchema = z.infer<typeof ContextVariablesSchema>

export const CustomPluginSchema = z.object({
  enabled: z.boolean().exactOptional(),
  functionName: z.string().exactOptional(),
  path: z.string().exactOptional(),
  rawBodyOnly: z.boolean().exactOptional(),
  requireSession: z.boolean().exactOptional(),
})

export type CustomPluginSchema = z.infer<typeof CustomPluginSchema>

export const CustomPluginsSchema = z.array(CustomPluginSchema)

export type CustomPluginsSchema = z.infer<typeof CustomPluginsSchema>

export const DetailedActivityLogsSchema = z.object({ enabled: z.boolean().exactOptional() })

export type DetailedActivityLogsSchema = z.infer<typeof DetailedActivityLogsSchema>

export const DetailedTracingSchema = z.object({ enabled: z.boolean().exactOptional() })

export type DetailedTracingSchema = z.infer<typeof DetailedTracingSchema>

export const DomainSchema = z.object({
  certificates: z.array(z.string()).exactOptional(),
  enabled: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type DomainSchema = z.infer<typeof DomainSchema>

export const DomainToCertificateSchema = z.object({
  certificate: z.string().exactOptional(),
  domain: z.string().exactOptional(),
})

export type DomainToCertificateSchema = z.infer<typeof DomainToCertificateSchema>

export const EndpointPostPluginSchema = z.object({
  enabled: z.boolean().exactOptional(),
  functionName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type EndpointPostPluginSchema = z.infer<typeof EndpointPostPluginSchema>

export const EndpointPostPluginsSchema = z.array(EndpointPostPluginSchema)

export type EndpointPostPluginsSchema = z.infer<typeof EndpointPostPluginsSchema>

export const EnforceTimeoutSchema = z.object({
  enabled: z.boolean().exactOptional(),
  value: z.int().exactOptional(),
})

export type EnforceTimeoutSchema = z.infer<typeof EnforceTimeoutSchema>

export const EventHandlerSchema = z.object({
  enabled: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  trigger: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type EventHandlerSchema = z.infer<typeof EventHandlerSchema>

export const EventHandlersSchema = z.array(EventHandlerSchema)

export type EventHandlersSchema = z.infer<typeof EventHandlersSchema>

export const FromOASExamplesSchema = z.object({
  code: z.int().exactOptional(),
  contentType: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  exampleName: z.string().exactOptional(),
})

export type FromOASExamplesSchema = z.infer<typeof FromOASExamplesSchema>

export const GatewayTagsSchema = z.object({
  enabled: z.boolean().exactOptional(),
  tags: z.array(z.string()).nullable().exactOptional(),
})

export type GatewayTagsSchema = z.infer<typeof GatewayTagsSchema>

export const PluginBundleSchema = z.object({
  enabled: z.boolean().exactOptional(),
  path: z.string().exactOptional(),
})

export type PluginBundleSchema = z.infer<typeof PluginBundleSchema>

export const PluginConfigDataSchema = z.object({
  enabled: z.boolean().exactOptional(),
  value: z.record(z.string(), z.any()).nullable().exactOptional(),
})

export type PluginConfigDataSchema = z.infer<typeof PluginConfigDataSchema>

export const PluginConfigSchema = z.object({
  bundle: PluginBundleSchema.exactOptional(),
  data: PluginConfigDataSchema.exactOptional(),
  driver: z.string().exactOptional(),
})

export type PluginConfigSchema = z.infer<typeof PluginConfigSchema>

export const PostAuthenticationPluginSchema = z.object({
  plugins: CustomPluginsSchema.exactOptional(),
})

export type PostAuthenticationPluginSchema = z.infer<typeof PostAuthenticationPluginSchema>

export const PostPluginSchema = z.object({ plugins: CustomPluginsSchema.exactOptional() })

export type PostPluginSchema = z.infer<typeof PostPluginSchema>

export const PrePluginSchema = z.object({ plugins: CustomPluginsSchema.exactOptional() })

export type PrePluginSchema = z.infer<typeof PrePluginSchema>

export const ResponsePluginSchema = z.object({ plugins: CustomPluginsSchema.exactOptional() })

export type ResponsePluginSchema = z.infer<typeof ResponsePluginSchema>

export const TrafficLogsSchema = z.object({ enabled: z.boolean().exactOptional() })

export type TrafficLogsSchema = z.infer<typeof TrafficLogsSchema>

export const HeaderSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type HeaderSchema = z.infer<typeof HeaderSchema>

export const HeadersSchema = z.array(HeaderSchema)

export type HeadersSchema = z.infer<typeof HeadersSchema>

export const TransformHeadersSchema = z.object({
  add: HeadersSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  remove: z.array(z.string()).exactOptional(),
})

export type TransformHeadersSchema = z.infer<typeof TransformHeadersSchema>

export const GlobalSchema = z.object({
  cache: CacheSchema.exactOptional(),
  contextVariables: ContextVariablesSchema.exactOptional(),
  cors: CORSSchema.exactOptional(),
  pluginConfig: PluginConfigSchema.exactOptional(),
  postAuthenticationPlugin: PostAuthenticationPluginSchema.exactOptional(),
  postAuthenticationPlugins: CustomPluginsSchema.exactOptional(),
  postPlugin: PostPluginSchema.exactOptional(),
  postPlugins: CustomPluginsSchema.exactOptional(),
  prePlugin: PrePluginSchema.exactOptional(),
  prePlugins: CustomPluginsSchema.exactOptional(),
  responsePlugin: ResponsePluginSchema.exactOptional(),
  responsePlugins: CustomPluginsSchema.exactOptional(),
  trafficLogs: TrafficLogsSchema.exactOptional(),
  transformRequestHeaders: TransformHeadersSchema.exactOptional(),
  transformResponseHeaders: TransformHeadersSchema.exactOptional(),
})

export type GlobalSchema = z.infer<typeof GlobalSchema>

export const GraphAccessDefinitionSchema = z.object({})

export type GraphAccessDefinitionSchema = z.infer<typeof GraphAccessDefinitionSchema>

export const HealthCheckItemSchema = z.object({
  componentId: z.string().exactOptional(),
  componentType: z.string().exactOptional(),
  output: z.string().exactOptional(),
  status: z.enum(['pass', 'fail', 'warn']).exactOptional(),
  time: z.string().exactOptional(),
})

export type HealthCheckItemSchema = z.infer<typeof HealthCheckItemSchema>

export const HealthCheckResponseSchema = z.object({
  description: z.string().exactOptional(),
  details: z.record(z.string(), HealthCheckItemSchema).exactOptional(),
  output: z.string().exactOptional(),
  status: z.enum(['pass', 'fail', 'warn']).exactOptional(),
  version: z.string().exactOptional(),
})

export type HealthCheckResponseSchema = z.infer<typeof HealthCheckResponseSchema>

export const StateSchema = z.object({
  active: z.boolean().exactOptional(),
  internal: z.boolean().exactOptional(),
})

export type StateSchema = z.infer<typeof StateSchema>

export const VersionToIDSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type VersionToIDSchema = z.infer<typeof VersionToIDSchema>

export const VersioningSchema = z.object({
  default: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  fallbackToDefault: z.boolean().exactOptional(),
  key: z.string().exactOptional(),
  location: z.string().exactOptional(),
  name: z.string().exactOptional(),
  stripVersioningData: z.boolean().exactOptional(),
  urlVersioningPattern: z.string().exactOptional(),
  versions: z.array(VersionToIDSchema).nullable().exactOptional(),
})

export type VersioningSchema = z.infer<typeof VersioningSchema>

export const InfoSchema = z.object({
  dbId: z.string().exactOptional(),
  expiration: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  orgId: z.string().exactOptional(),
  state: StateSchema.exactOptional(),
  versioning: VersioningSchema.exactOptional(),
})

export type InfoSchema = z.infer<typeof InfoSchema>

export const InternalSchema = z.object({ enabled: z.boolean().exactOptional() })

export type InternalSchema = z.infer<typeof InternalSchema>

export const JWTDataSchema = z.object({ secret: z.string().exactOptional() })

export type JWTDataSchema = z.infer<typeof JWTDataSchema>

export const ListenPathSchema = z.object({
  strip: z.boolean().exactOptional(),
  value: z.string().exactOptional(),
})

export type ListenPathSchema = z.infer<typeof ListenPathSchema>

export const TrackEndpointSchema = z.object({ enabled: z.boolean().exactOptional() })

export type TrackEndpointSchema = z.infer<typeof TrackEndpointSchema>

export const MockResponseSchema = z.object({
  body: z.string().exactOptional(),
  code: z.int().exactOptional(),
  enabled: z.boolean().exactOptional(),
  fromOASExamples: FromOASExamplesSchema.exactOptional(),
  headers: HeadersSchema.exactOptional(),
})

export type MockResponseSchema = z.infer<typeof MockResponseSchema>

export const RateLimitEndpointSchema = z.object({
  enabled: z.boolean().exactOptional(),
  per: z.int().exactOptional(),
  rate: z.int().exactOptional(),
})

export type RateLimitEndpointSchema = z.infer<typeof RateLimitEndpointSchema>

export const RequestSizeLimitSchema = z.object({
  enabled: z.boolean().exactOptional(),
  value: z.int().exactOptional(),
})

export type RequestSizeLimitSchema = z.infer<typeof RequestSizeLimitSchema>

export const TransformBodySchema = z.object({
  body: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  format: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type TransformBodySchema = z.infer<typeof TransformBodySchema>

export const TransformRequestMethodSchema = z.object({
  enabled: z.boolean().exactOptional(),
  toMethod: z.string().exactOptional(),
})

export type TransformRequestMethodSchema = z.infer<typeof TransformRequestMethodSchema>

export const URLRewriteRuleSchema = z.object({
  in: z.string().exactOptional(),
  name: z.string().exactOptional(),
  negate: z.boolean().exactOptional(),
  pattern: z.string().exactOptional(),
})

export type URLRewriteRuleSchema = z.infer<typeof URLRewriteRuleSchema>

export const URLRewriteTriggerSchema = z.object({
  condition: z.string().exactOptional(),
  rewriteTo: z.string().exactOptional(),
  rules: z.array(URLRewriteRuleSchema).exactOptional(),
})

export type URLRewriteTriggerSchema = z.infer<typeof URLRewriteTriggerSchema>

export const URLRewriteSchema = z.object({
  enabled: z.boolean().exactOptional(),
  pattern: z.string().exactOptional(),
  rewriteTo: z.string().exactOptional(),
  triggers: z.array(URLRewriteTriggerSchema).exactOptional(),
})

export type URLRewriteSchema = z.infer<typeof URLRewriteSchema>

export const ValidateRequestSchema = z.object({
  enabled: z.boolean().exactOptional(),
  errorResponseCode: z.int().exactOptional(),
})

export type ValidateRequestSchema = z.infer<typeof ValidateRequestSchema>

export const VirtualEndpointSchema = z.object({
  body: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  functionName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
  proxyOnError: z.boolean().exactOptional(),
  requireSession: z.boolean().exactOptional(),
})

export type VirtualEndpointSchema = z.infer<typeof VirtualEndpointSchema>

export const OperationSchema = z.object({
  allow: AllowanceSchema.exactOptional(),
  block: AllowanceSchema.exactOptional(),
  cache: CachePluginSchema.exactOptional(),
  circuitBreaker: CircuitBreakerSchema.exactOptional(),
  doNotTrackEndpoint: TrackEndpointSchema.exactOptional(),
  enforceTimeout: EnforceTimeoutSchema.exactOptional(),
  ignoreAuthentication: AllowanceSchema.exactOptional(),
  internal: InternalSchema.exactOptional(),
  mockResponse: MockResponseSchema.exactOptional(),
  postPlugins: EndpointPostPluginsSchema.exactOptional(),
  rateLimit: RateLimitEndpointSchema.exactOptional(),
  requestSizeLimit: RequestSizeLimitSchema.exactOptional(),
  trackEndpoint: TrackEndpointSchema.exactOptional(),
  transformRequestBody: TransformBodySchema.exactOptional(),
  transformRequestHeaders: TransformHeadersSchema.exactOptional(),
  transformRequestMethod: TransformRequestMethodSchema.exactOptional(),
  transformResponseBody: TransformBodySchema.exactOptional(),
  transformResponseHeaders: TransformHeadersSchema.exactOptional(),
  urlRewrite: URLRewriteSchema.exactOptional(),
  validateRequest: ValidateRequestSchema.exactOptional(),
  virtualEndpoint: VirtualEndpointSchema.exactOptional(),
})

export type OperationSchema = z.infer<typeof OperationSchema>

export const OperationsSchema = z.record(z.string(), OperationSchema)

export type OperationsSchema = z.infer<typeof OperationsSchema>

export const MiddlewareSchema = z.object({
  global: GlobalSchema.exactOptional(),
  operations: OperationsSchema.exactOptional(),
})

export type MiddlewareSchema = z.infer<typeof MiddlewareSchema>

export const MonitorSchema = z.object({
  trigger_limits: z
    .array(z.number())
    .nullable()
    .meta({ examples: [[80, 60, 50]] })
    .exactOptional(),
})

export type MonitorSchema = z.infer<typeof MonitorSchema>

export const MutualTLSSchema = z.object({
  domainToCertificateMapping: z.array(DomainToCertificateSchema).nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type MutualTLSSchema = z.infer<typeof MutualTLSSchema>

export const NewClientRequestSchema = z.object({
  api_id: z
    .string()
    .meta({ examples: ['keyless'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ examples: ['2a06b398c17f46908de3dffcb71ef87b'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['google client login'] })
    .exactOptional(),
  meta_data: z.record(z.string(), z.string()).nullable().exactOptional(),
  policy_id: z.string().exactOptional(),
  redirect_uri: z
    .string()
    .meta({ examples: ['https://httpbin.org/ip'] })
    .exactOptional(),
  secret: z
    .string()
    .meta({ examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'] })
    .exactOptional(),
})

export type NewClientRequestSchema = z.infer<typeof NewClientRequestSchema>

export const OASSchemaResponseSchema = z.object({
  message: z.string().exactOptional(),
  schema: z.any().exactOptional(),
  status: z.string().exactOptional(),
})

export type OASSchemaResponseSchema = z.infer<typeof OASSchemaResponseSchema>

export const OAuthClientTokenSchema = z.object({
  code: z.string().exactOptional(),
  expires: z.int().exactOptional(),
})

export type OAuthClientTokenSchema = z.infer<typeof OAuthClientTokenSchema>

export const PaginationStatusSchema = z.object({
  page_num: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
  page_total: z.int().exactOptional(),
})

export type PaginationStatusSchema = z.infer<typeof PaginationStatusSchema>

export const PaginatedOAuthClientTokensSchema = z.object({
  Pagination: PaginationStatusSchema.exactOptional(),
  Tokens: z.array(OAuthClientTokenSchema).nullable().exactOptional(),
})

export type PaginatedOAuthClientTokensSchema = z.infer<typeof PaginatedOAuthClientTokensSchema>

export const PolicyPartitionsSchema = z.object({
  acl: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  complexity: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  per_api: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  quota: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  rate_limit: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type PolicyPartitionsSchema = z.infer<typeof PolicyPartitionsSchema>

export const PolicySchema = z.object({
  _id: z
    .string()
    .meta({ examples: ['5ead7120575961000181867e'] })
    .exactOptional(),
  access_rights: z.record(z.string(), AccessDefinitionSchema).nullable().exactOptional(),
  active: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  enable_http_signature_validation: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  graphql_access_rights: z
    .record(z.string(), GraphAccessDefinitionSchema)
    .nullable()
    .exactOptional(),
  hmac_enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['5ead7120575961000181867e'] })
    .exactOptional(),
  is_inactive: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  key_expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  last_updated: z
    .string()
    .meta({ examples: ['1655965189'] })
    .exactOptional(),
  max_query_depth: z
    .int()
    .meta({ examples: [-1] })
    .exactOptional(),
  meta_data: z.record(z.string(), z.any()).nullable().exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Swagger Petstore Policy'] })
    .exactOptional(),
  org_id: z
    .string()
    .meta({ examples: ['5e9d9544a1dcd60001d0ed20'] })
    .exactOptional(),
  partitions: PolicyPartitionsSchema.exactOptional(),
  per: z
    .number()
    .meta({ examples: [60] })
    .exactOptional(),
  post_expiry_action: z
    .enum(['retain', 'delete'])
    .meta({
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      examples: ['delete'],
    })
    .exactOptional(),
  post_expiry_grace_period: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
      examples: [0],
    })
    .exactOptional(),
  quota_max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] })
    .exactOptional(),
  quota_renewal_rate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [3600] })
    .exactOptional(),
  rate: z
    .number()
    .meta({ examples: [1000] })
    .exactOptional(),
  smoothing: RateLimitSmoothingSchema.exactOptional(),
  tags: z.array(z.string()).nullable().exactOptional(),
  throttle_interval: z
    .number()
    .meta({ examples: [-1] })
    .exactOptional(),
  throttle_retry_limit: z
    .int()
    .meta({ examples: [-1] })
    .exactOptional(),
})

export type PolicySchema = z.infer<typeof PolicySchema>

export const PolicyUpdateObjSchema = z.object({
  apply_policies: z.array(z.string()).nullable().exactOptional(),
  policy: z.string().exactOptional(),
})

export type PolicyUpdateObjSchema = z.infer<typeof PolicyUpdateObjSchema>

export const RateLimitSchema = z.object({
  enabled: z.boolean().exactOptional(),
  per: z.int().exactOptional(),
  rate: z.int().exactOptional(),
})

export type RateLimitSchema = z.infer<typeof RateLimitSchema>

export const ServerSchema = z.object({
  authentication: AuthenticationSchema.exactOptional(),
  clientCertificates: ClientCertificatesSchema.exactOptional(),
  customDomain: DomainSchema.exactOptional(),
  detailedActivityLogs: DetailedActivityLogsSchema.exactOptional(),
  detailedTracing: DetailedTracingSchema.exactOptional(),
  eventHandlers: EventHandlersSchema.exactOptional(),
  gatewayTags: GatewayTagsSchema.exactOptional(),
  listenPath: ListenPathSchema.exactOptional(),
})

export type ServerSchema = z.infer<typeof ServerSchema>

export const ServiceDiscoveryCacheSchema = z.object({
  enabled: z.boolean().exactOptional(),
  timeout: z.int().exactOptional(),
})

export type ServiceDiscoveryCacheSchema = z.infer<typeof ServiceDiscoveryCacheSchema>

export const ServiceDiscoverySchema = z.object({
  cache: ServiceDiscoveryCacheSchema.exactOptional(),
  cacheTimeout: z.int().exactOptional(),
  dataPath: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  endpointReturnsList: z.boolean().exactOptional(),
  parentDataPath: z.string().exactOptional(),
  portDataPath: z.string().exactOptional(),
  queryEndpoint: z.string().exactOptional(),
  targetPath: z.string().exactOptional(),
  useNestedQuery: z.boolean().exactOptional(),
  useTargetList: z.boolean().exactOptional(),
})

export type ServiceDiscoverySchema = z.infer<typeof ServiceDiscoverySchema>

export const SessionStateSchema = z.object({
  access_rights: z.record(z.string(), AccessDefinitionSchema).nullable().exactOptional(),
  alias: z
    .string()
    .meta({ examples: ['portal-developer@example.org'] })
    .exactOptional(),
  allowance: z
    .number()
    .meta({ examples: [1000] })
    .exactOptional(),
  apply_policies: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['641c15dd0fffb800010197bf']] })
    .exactOptional(),
  apply_policy_id: z
    .string()
    .meta({
      description:
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      examples: ['641c15dd0fffb800010197bf'],
      deprecated: true,
    })
    .exactOptional(),
  basic_auth_data: BasicAuthDataSchema.exactOptional(),
  certificate: z.string().exactOptional(),
  data_expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  date_created: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2024-03-13T03:56:46.568042549Z'] })
    .exactOptional(),
  enable_detail_recording: z
    .boolean()
    .meta({
      description: 'deprecated use enable_detailed_recording going forward instead',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  enable_detailed_recording: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  enable_http_signature_validation: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1712895619] })
    .exactOptional(),
  hmac_enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  hmac_string: z.string().exactOptional(),
  id_extractor_deadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_inactive: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  jwt_data: JWTDataSchema.exactOptional(),
  last_check: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  last_updated: z
    .string()
    .meta({ examples: ['1710302206'] })
    .exactOptional(),
  max_query_depth: z
    .int()
    .meta({ examples: [-1] })
    .exactOptional(),
  meta_data: z
    .record(z.string(), z.any())
    .nullable()
    .meta({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] })
    .exactOptional(),
  monitor: MonitorSchema.exactOptional(),
  oauth_client_id: z.string().exactOptional(),
  oauth_keys: z.record(z.string(), z.string()).nullable().exactOptional(),
  org_id: z
    .string()
    .meta({ examples: ['5e9d9544a1dcd60001d0ed20'] })
    .exactOptional(),
  per: z
    .number()
    .meta({ examples: [5] })
    .exactOptional(),
  post_expiry_action: z
    .enum(['retain', 'delete'])
    .meta({
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      examples: ['delete'],
    })
    .exactOptional(),
  post_expiry_grace_period: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
      examples: [0],
    })
    .exactOptional(),
  quota_max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [20000] })
    .exactOptional(),
  quota_remaining: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [20000] })
    .exactOptional(),
  quota_renewal_rate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [31556952] })
    .exactOptional(),
  quota_renews: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1710302205] })
    .exactOptional(),
  rate: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  rsa_certificate_id: z.string().exactOptional(),
  session_lifetime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  smoothing: RateLimitSmoothingSchema.exactOptional(),
  tags: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['edge', 'edge-eu']] })
    .exactOptional(),
  throttle_interval: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  throttle_retry_limit: z
    .int()
    .meta({ examples: [1000] })
    .exactOptional(),
})

export type SessionStateSchema = z.infer<typeof SessionStateSchema>

export const TestSchema = z.object({ serviceDiscovery: ServiceDiscoverySchema.exactOptional() })

export type TestSchema = z.infer<typeof TestSchema>

export const TraceHttpRequestSchema = z.object({
  body: z.string().exactOptional(),
  headers: HttpHeaderSchema.exactOptional(),
  method: z
    .string()
    .meta({ examples: ['GET'] })
    .exactOptional(),
  path: z
    .string()
    .meta({ examples: ['/keyless-test/'] })
    .exactOptional(),
})

export type TraceHttpRequestSchema = z.infer<typeof TraceHttpRequestSchema>

export const UpstreamSchema = z.object({
  certificatePinning: CertificatePinningSchema.exactOptional(),
  mutualTLS: MutualTLSSchema.exactOptional(),
  rateLimit: RateLimitSchema.exactOptional(),
  serviceDiscovery: ServiceDiscoverySchema.exactOptional(),
  test: TestSchema.exactOptional(),
  url: z.string().exactOptional(),
})

export type UpstreamSchema = z.infer<typeof UpstreamSchema>

export const XTykAPIGatewaySchema = z.object({
  info: InfoSchema.exactOptional(),
  middleware: MiddlewareSchema.exactOptional(),
  server: ServerSchema.exactOptional(),
  upstream: UpstreamSchema.exactOptional(),
})

export type XTykAPIGatewaySchema = z.infer<typeof XTykAPIGatewaySchema>

export const TykVendorExtensionSchema = z.object({
  'x-tyk-api-gateway': XTykAPIGatewaySchema.exactOptional(),
})

export type TykVendorExtensionSchema = z.infer<typeof TykVendorExtensionSchema>

export const TraceRequestSchema = z.xor([z.any(), z.any()])

export type TraceRequestSchema = z.infer<typeof TraceRequestSchema>

export const TraceResponseSchema = z.object({
  logs: z
    .string()
    .meta({ examples: ['{"level":"warning","msg":"Legacy path detected! Upgrade to extended....'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['ok'] })
    .exactOptional(),
  response: z
    .string()
    .meta({
      examples: [
        '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
      ],
    })
    .exactOptional(),
})

export type TraceResponseSchema = z.infer<typeof TraceResponseSchema>

export const VersionMetaSchema = z.object({
  expirationDate: z
    .string()
    .meta({ examples: ['2026-03-26 09:00'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['keyless'] })
    .exactOptional(),
  internal: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  isDefaultVersion: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Tyk Test Keyless API'] })
    .exactOptional(),
  versionName: z
    .string()
    .meta({ examples: ['v2'] })
    .exactOptional(),
})

export type VersionMetaSchema = z.infer<typeof VersionMetaSchema>

export const VersionMetasSchema = z.object({
  apis: z.array(VersionMetaSchema).nullable().exactOptional(),
  status: z
    .string()
    .meta({ examples: ['success'] })
    .exactOptional(),
})

export type VersionMetasSchema = z.infer<typeof VersionMetasSchema>
