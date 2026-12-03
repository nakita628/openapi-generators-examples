import * as v from 'valibot'

export const CertsCertificateBasicsSchema = v.partial(
  v.object({
    dns_names: v.nullable(v.array(v.string())),
    has_private: v.boolean(),
    id: v.string(),
    is_ca: v.boolean(),
    issuer_cn: v.string(),
    not_after: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    not_before: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    subject_cn: v.string(),
  }),
)

export type CertsCertificateBasicsSchema = v.InferOutput<typeof CertsCertificateBasicsSchema>

export const APIAllCertificateBasicsSchema = v.partial(
  v.object({ certs: v.nullable(v.array(CertsCertificateBasicsSchema)) }),
)

export type APIAllCertificateBasicsSchema = v.InferOutput<typeof APIAllCertificateBasicsSchema>

export const APIAllCertificatesSchema = v.partial(
  v.object({ certs: v.nullable(v.array(v.string())) }),
)

export type APIAllCertificatesSchema = v.InferOutput<typeof APIAllCertificatesSchema>

export const APICertificateStatusMessageSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        ],
      }),
    ),
    message: v.pipe(v.string(), v.metadata({ examples: ['Certificate added'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
  }),
)

export type APICertificateStatusMessageSchema = v.InferOutput<
  typeof APICertificateStatusMessageSchema
>

export const CORSConfigSchema = v.partial(
  v.object({
    allow_credentials: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    allowed_headers: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['Origin', 'Accept', 'Content-Type', 'Authorization']] }),
    ),
    allowed_methods: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['GET', 'HEAD', 'POST']] }),
    ),
    allowed_origins: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['https://*.foo.com']] }),
    ),
    debug: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    enable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    exposed_headers: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['Accept', 'Content-Type']] }),
    ),
    max_age: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [24] })),
    options_passthrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type CORSConfigSchema = v.InferOutput<typeof CORSConfigSchema>

export const AnalyticsPluginConfigSchema = v.partial(
  v.object({ enable: v.boolean(), func_name: v.string(), plugin_path: v.string() }),
)

export type AnalyticsPluginConfigSchema = v.InferOutput<typeof AnalyticsPluginConfigSchema>

export const SignatureConfigSchema = v.partial(
  v.object({
    algorithm: v.string(),
    allowed_clock_skew: v.pipe(v.number(), v.integer()),
    error_code: v.pipe(v.number(), v.integer()),
    error_message: v.string(),
    header: v.string(),
    param_name: v.string(),
    secret: v.string(),
    use_param: v.boolean(),
  }),
)

export type SignatureConfigSchema = v.InferOutput<typeof SignatureConfigSchema>

export const AuthConfigSchema = v.partial(
  v.object({
    auth_header_name: v.pipe(v.string(), v.metadata({ examples: ['Authorization'] })),
    cookie_name: v.string(),
    disable_header: v.boolean(),
    name: v.string(),
    param_name: v.string(),
    signature: SignatureConfigSchema,
    use_certificate: v.boolean(),
    use_cookie: v.boolean(),
    use_param: v.boolean(),
    validate_signature: v.boolean(),
  }),
)

export type AuthConfigSchema = v.InferOutput<typeof AuthConfigSchema>

export const AuthProviderMetaSchema = v.partial(
  v.object({
    meta: v.nullable(v.record(v.string(), v.any())),
    name: v.string(),
    storage_engine: v.string(),
  }),
)

export type AuthProviderMetaSchema = v.InferOutput<typeof AuthProviderMetaSchema>

export const CacheOptionsSchema = v.partial(
  v.object({
    cache_all_safe_requests: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    cache_by_headers: v.nullable(v.array(v.string())),
    cache_control_ttl_header: v.string(),
    cache_response_codes: v.nullable(v.array(v.pipe(v.number(), v.integer()))),
    cache_timeout: v.pipe(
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
      v.metadata({ examples: [60] }),
    ),
    enable_cache: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    enable_upstream_cache_control: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type CacheOptionsSchema = v.InferOutput<typeof CacheOptionsSchema>

export const MiddlewareDefinitionSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    name: v.pipe(v.string(), v.metadata({ examples: ['PreMiddlewareFunction'] })),
    path: v.string(),
    raw_body_only: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    require_session: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type MiddlewareDefinitionSchema = v.InferOutput<typeof MiddlewareDefinitionSchema>

export const MiddlewareIdExtractorSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    extract_from: v.string(),
    extract_with: v.string(),
    extractor_config: v.nullable(v.record(v.string(), v.any())),
  }),
)

export type MiddlewareIdExtractorSchema = v.InferOutput<typeof MiddlewareIdExtractorSchema>

export const MiddlewareSectionSchema = v.partial(
  v.object({
    auth_check: MiddlewareDefinitionSchema,
    driver: v.string(),
    id_extractor: MiddlewareIdExtractorSchema,
    post: v.nullable(v.array(MiddlewareDefinitionSchema)),
    post_key_auth: v.nullable(v.array(MiddlewareDefinitionSchema)),
    pre: v.nullable(v.array(MiddlewareDefinitionSchema)),
    response: v.nullable(v.array(MiddlewareDefinitionSchema)),
  }),
)

export type MiddlewareSectionSchema = v.InferOutput<typeof MiddlewareSectionSchema>

export const VersionDefinitionSchema = v.partial(
  v.object({
    default: v.string(),
    enabled: v.boolean(),
    fallback_to_default: v.boolean(),
    key: v.pipe(v.string(), v.metadata({ examples: ['x-api-version'] })),
    location: v.pipe(v.string(), v.metadata({ examples: ['header'] })),
    name: v.string(),
    strip_path: v.boolean(),
    strip_versioning_data: v.boolean(),
    url_versioning_pattern: v.string(),
    versions: v.nullable(v.record(v.string(), v.string())),
  }),
)

export type VersionDefinitionSchema = v.InferOutput<typeof VersionDefinitionSchema>

export const EventHandlerTriggerConfigSchema = v.partial(
  v.object({ handler_meta: v.nullable(v.record(v.string(), v.any())), handler_name: v.string() }),
)

export type EventHandlerTriggerConfigSchema = v.InferOutput<typeof EventHandlerTriggerConfigSchema>

export const EventHandlerMetaConfigSchema = v.partial(
  v.object({ events: v.nullable(v.record(v.string(), v.array(EventHandlerTriggerConfigSchema))) }),
)

export type EventHandlerMetaConfigSchema = v.InferOutput<typeof EventHandlerMetaConfigSchema>

export const IntrospectionCacheSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    timeout: v.pipe(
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

export type IntrospectionCacheSchema = v.InferOutput<typeof IntrospectionCacheSchema>

export const IntrospectionSchema = v.partial(
  v.object({
    cache: IntrospectionCacheSchema,
    client_id: v.string(),
    client_secret: v.string(),
    enabled: v.boolean(),
    identity_base_field: v.string(),
    url: v.string(),
  }),
)

export type IntrospectionSchema = v.InferOutput<typeof IntrospectionSchema>

export const JWTValidationSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    expires_at_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    identity_base_field: v.string(),
    issued_at_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    not_before_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    signing_method: v.string(),
    source: v.string(),
  }),
)

export type JWTValidationSchema = v.InferOutput<typeof JWTValidationSchema>

export const ProviderSchema = v.partial(
  v.object({ introspection: IntrospectionSchema, jwt: JWTValidationSchema }),
)

export type ProviderSchema = v.InferOutput<typeof ProviderSchema>

export const ExternalOAuthSchema = v.partial(
  v.object({ enabled: v.boolean(), providers: v.nullable(v.array(ProviderSchema)) }),
)

export type ExternalOAuthSchema = v.InferOutput<typeof ExternalOAuthSchema>

export const GlobalRateLimitSchema = v.partial(
  v.object({ disabled: v.boolean(), per: v.number(), rate: v.number() }),
)

export type GlobalRateLimitSchema = v.InferOutput<typeof GlobalRateLimitSchema>

export const GraphQLTypeFieldsSchema = v.partial(
  v.object({ fields: v.nullable(v.array(v.string())), type: v.string() }),
)

export type GraphQLTypeFieldsSchema = v.InferOutput<typeof GraphQLTypeFieldsSchema>

export const GraphQLEngineDataSourceSchema = v.partial(
  v.object({
    config: v.any(),
    internal: v.boolean(),
    kind: v.string(),
    name: v.string(),
    root_fields: v.nullable(v.array(GraphQLTypeFieldsSchema)),
  }),
)

export type GraphQLEngineDataSourceSchema = v.InferOutput<typeof GraphQLEngineDataSourceSchema>

export const GraphQLFieldConfigSchema = v.partial(
  v.object({
    disable_default_mapping: v.boolean(),
    field_name: v.string(),
    path: v.nullable(v.array(v.string())),
    type_name: v.string(),
  }),
)

export type GraphQLFieldConfigSchema = v.InferOutput<typeof GraphQLFieldConfigSchema>

export const UDGGlobalHeaderSchema = v.partial(v.object({ key: v.string(), value: v.string() }))

export type UDGGlobalHeaderSchema = v.InferOutput<typeof UDGGlobalHeaderSchema>

export const GraphQLEngineConfigSchema = v.partial(
  v.object({
    data_sources: v.nullable(v.array(GraphQLEngineDataSourceSchema)),
    field_configs: v.nullable(v.array(GraphQLFieldConfigSchema)),
    global_headers: v.nullable(v.array(UDGGlobalHeaderSchema)),
  }),
)

export type GraphQLEngineConfigSchema = v.InferOutput<typeof GraphQLEngineConfigSchema>

export const GraphQLIntrospectionConfigSchema = v.partial(v.object({ disabled: v.boolean() }))

export type GraphQLIntrospectionConfigSchema = v.InferOutput<
  typeof GraphQLIntrospectionConfigSchema
>

export const GraphQLPlaygroundSchema = v.partial(
  v.object({ enabled: v.boolean(), path: v.string() }),
)

export type GraphQLPlaygroundSchema = v.InferOutput<typeof GraphQLPlaygroundSchema>

export const GraphQLProxyFeaturesConfigSchema = v.partial(
  v.object({ use_immutable_headers: v.boolean() }),
)

export type GraphQLProxyFeaturesConfigSchema = v.InferOutput<
  typeof GraphQLProxyFeaturesConfigSchema
>

export const RequestHeadersRewriteConfigSchema = v.partial(
  v.object({ remove: v.boolean(), value: v.string() }),
)

export type RequestHeadersRewriteConfigSchema = v.InferOutput<
  typeof RequestHeadersRewriteConfigSchema
>

export const GraphQLResponseExtensionsSchema = v.partial(
  v.object({ on_error_forwarding: v.boolean() }),
)

export type GraphQLResponseExtensionsSchema = v.InferOutput<typeof GraphQLResponseExtensionsSchema>

export const GraphQLProxyConfigSchema = v.partial(
  v.object({
    auth_headers: v.nullable(v.record(v.string(), v.string())),
    features: GraphQLProxyFeaturesConfigSchema,
    request_headers: v.nullable(v.record(v.string(), v.string())),
    request_headers_rewrite: v.nullable(v.record(v.string(), RequestHeadersRewriteConfigSchema)),
    subscription_type: v.string(),
    use_response_extensions: GraphQLResponseExtensionsSchema,
  }),
)

export type GraphQLProxyConfigSchema = v.InferOutput<typeof GraphQLProxyConfigSchema>

export const GraphQLSubgraphConfigSchema = v.partial(v.object({ sdl: v.string() }))

export type GraphQLSubgraphConfigSchema = v.InferOutput<typeof GraphQLSubgraphConfigSchema>

export const GraphQLSubgraphEntitySchema = v.partial(
  v.object({
    api_id: v.string(),
    headers: v.nullable(v.record(v.string(), v.string())),
    name: v.string(),
    sdl: v.string(),
    subscription_type: v.string(),
    url: v.string(),
  }),
)

export type GraphQLSubgraphEntitySchema = v.InferOutput<typeof GraphQLSubgraphEntitySchema>

export const GraphQLSupergraphConfigSchema = v.partial(
  v.object({
    disable_query_batching: v.boolean(),
    global_headers: v.nullable(v.record(v.string(), v.string())),
    merged_sdl: v.string(),
    subgraphs: v.nullable(v.array(GraphQLSubgraphEntitySchema)),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type GraphQLSupergraphConfigSchema = v.InferOutput<typeof GraphQLSupergraphConfigSchema>

export const DatasourceSourceConfigSchema = v.partial(
  v.object({ data_source_config: v.any(), kind: v.string() }),
)

export type DatasourceSourceConfigSchema = v.InferOutput<typeof DatasourceSourceConfigSchema>

export const DatasourceMappingConfigurationSchema = v.partial(
  v.object({ disabled: v.boolean(), path: v.string() }),
)

export type DatasourceMappingConfigurationSchema = v.InferOutput<
  typeof DatasourceMappingConfigurationSchema
>

export const DatasourceTypeFieldConfigurationSchema = v.partial(
  v.object({
    data_source: DatasourceSourceConfigSchema,
    field_name: v.string(),
    mapping: DatasourceMappingConfigurationSchema,
    type_name: v.string(),
  }),
)

export type DatasourceTypeFieldConfigurationSchema = v.InferOutput<
  typeof DatasourceTypeFieldConfigurationSchema
>

export const GraphQLConfigSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    engine: GraphQLEngineConfigSchema,
    execution_mode: v.picklist(['proxyOnly', 'executionEngine', 'subgraph', 'supergraph', '']),
    introspection: GraphQLIntrospectionConfigSchema,
    last_schema_update: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    playground: GraphQLPlaygroundSchema,
    proxy: GraphQLProxyConfigSchema,
    schema: v.string(),
    subgraph: GraphQLSubgraphConfigSchema,
    supergraph: GraphQLSupergraphConfigSchema,
    type_field_configurations: v.nullable(v.array(DatasourceTypeFieldConfigurationSchema)),
    version: v.picklist(['1', '2', '']),
  }),
)

export type GraphQLConfigSchema = v.InferOutput<typeof GraphQLConfigSchema>

export const NotificationsManagerSchema = v.partial(
  v.object({ oauth_on_keychange_url: v.string(), shared_secret: v.string() }),
)

export type NotificationsManagerSchema = v.InferOutput<typeof NotificationsManagerSchema>

export const OIDProviderConfigSchema = v.partial(
  v.object({ client_ids: v.nullable(v.record(v.string(), v.string())), issuer: v.string() }),
)

export type OIDProviderConfigSchema = v.InferOutput<typeof OIDProviderConfigSchema>

export const OpenIDOptionsSchema = v.partial(
  v.object({
    providers: v.nullable(v.array(OIDProviderConfigSchema)),
    segregate_by_client: v.boolean(),
  }),
)

export type OpenIDOptionsSchema = v.InferOutput<typeof OpenIDOptionsSchema>

export const ServiceDiscoveryConfigurationSchema = v.partial(
  v.object({
    cache_disabled: v.boolean(),
    cache_timeout: v.pipe(v.number(), v.integer()),
    data_path: v.string(),
    endpoint_returns_list: v.boolean(),
    parent_data_path: v.string(),
    port_data_path: v.string(),
    query_endpoint: v.string(),
    target_path: v.string(),
    use_discovery_service: v.boolean(),
    use_nested_query: v.boolean(),
    use_target_list: v.boolean(),
  }),
)

export type ServiceDiscoveryConfigurationSchema = v.InferOutput<
  typeof ServiceDiscoveryConfigurationSchema
>

export const ProxyConfigSchema = v.partial(
  v.object({
    check_host_against_uptime_tests: v.boolean(),
    disable_strip_slash: v.boolean(),
    enable_load_balancing: v.boolean(),
    listen_path: v.pipe(v.string(), v.metadata({ examples: ['/relative-path-examples/'] })),
    preserve_host_header: v.boolean(),
    service_discovery: ServiceDiscoveryConfigurationSchema,
    strip_listen_path: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    target_list: v.nullable(v.array(v.string())),
    target_url: v.pipe(v.string(), v.metadata({ examples: ['https://httpbin.org/'] })),
    transport: v.partial(
      v.object({
        proxy_url: v.string(),
        ssl_ciphers: v.nullable(v.array(v.string())),
        ssl_force_common_name_check: v.boolean(),
        ssl_insecure_skip_verify: v.boolean(),
        ssl_max_version: v.pipe(v.number(), v.integer(), v.minValue(0)),
        ssl_min_version: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    ),
  }),
)

export type ProxyConfigSchema = v.InferOutput<typeof ProxyConfigSchema>

export const RequestSigningMetaSchema = v.partial(
  v.object({
    algorithm: v.string(),
    certificate_id: v.string(),
    header_list: v.nullable(v.array(v.string())),
    is_enabled: v.boolean(),
    key_id: v.string(),
    secret: v.string(),
    signature_header: v.string(),
  }),
)

export type RequestSigningMetaSchema = v.InferOutput<typeof RequestSigningMetaSchema>

export const ResponseProcessorSchema = v.partial(v.object({ name: v.string(), options: v.any() }))

export type ResponseProcessorSchema = v.InferOutput<typeof ResponseProcessorSchema>

export const ScopeClaimSchema = v.partial(
  v.object({ scope_claim_name: v.string(), scope_to_policy: v.record(v.string(), v.string()) }),
)

export type ScopeClaimSchema = v.InferOutput<typeof ScopeClaimSchema>

export const ScopesSchema = v.partial(v.object({ jwt: ScopeClaimSchema, oidc: ScopeClaimSchema }))

export type ScopesSchema = v.InferOutput<typeof ScopesSchema>

export const SessionProviderMetaSchema = v.partial(
  v.object({
    meta: v.nullable(v.record(v.string(), v.any())),
    name: v.string(),
    storage_engine: v.string(),
  }),
)

export type SessionProviderMetaSchema = v.InferOutput<typeof SessionProviderMetaSchema>

export const CheckCommandSchema = v.partial(v.object({ message: v.string(), name: v.string() }))

export type CheckCommandSchema = v.InferOutput<typeof CheckCommandSchema>

export const HostCheckObjectSchema = v.partial(
  v.object({
    body: v.string(),
    commands: v.nullable(v.array(CheckCommandSchema)),
    enable_proxy_protocol: v.boolean(),
    headers: v.nullable(v.record(v.string(), v.string())),
    method: v.string(),
    protocol: v.string(),
    timeout: v.pipe(v.number(), v.integer()),
    url: v.string(),
  }),
)

export type HostCheckObjectSchema = v.InferOutput<typeof HostCheckObjectSchema>

export const UptimeTestsConfigSchema = v.partial(
  v.object({
    expire_utime_after: v.pipe(v.number(), v.integer()),
    recheck_wait: v.pipe(v.number(), v.integer()),
    service_discovery: ServiceDiscoveryConfigurationSchema,
  }),
)

export type UptimeTestsConfigSchema = v.InferOutput<typeof UptimeTestsConfigSchema>

export const UptimeTestsSchema = v.partial(
  v.object({
    check_list: v.nullable(v.array(HostCheckObjectSchema)),
    config: UptimeTestsConfigSchema,
  }),
)

export type UptimeTestsSchema = v.InferOutput<typeof UptimeTestsSchema>

export const CacheMetaSchema = v.partial(
  v.object({
    cache_key_regex: v.string(),
    cache_response_codes: v.nullable(v.array(v.pipe(v.number(), v.integer()))),
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    timeout: v.pipe(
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

export type CacheMetaSchema = v.InferOutput<typeof CacheMetaSchema>

export const EndpointMethodMetaSchema = v.partial(
  v.object({
    action: v.picklist(['no_action', 'reply']),
    code: v.pipe(v.number(), v.integer()),
    data: v.string(),
    headers: v.nullable(v.record(v.string(), v.string())),
  }),
)

export type EndpointMethodMetaSchema = v.InferOutput<typeof EndpointMethodMetaSchema>

export const EndPointMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    ignore_case: v.boolean(),
    method: v.string(),
    method_actions: v.record(v.string(), EndpointMethodMetaSchema),
    path: v.string(),
  }),
)

export type EndPointMetaSchema = v.InferOutput<typeof EndPointMetaSchema>

export const CircuitBreakerMetaSchema = v.partial(
  v.object({
    disable_half_open_state: v.boolean(),
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    return_to_service_after: v.pipe(v.number(), v.integer()),
    samples: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    threshold_percent: v.number(),
  }),
)

export type CircuitBreakerMetaSchema = v.InferOutput<typeof CircuitBreakerMetaSchema>

export const TrackEndpointMetaSchema = v.partial(
  v.object({ disabled: v.boolean(), method: v.string(), path: v.string() }),
)

export type TrackEndpointMetaSchema = v.InferOutput<typeof TrackEndpointMetaSchema>

export const GoPluginMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    func_name: v.string(),
    method: v.string(),
    path: v.string(),
    plugin_path: v.string(),
  }),
)

export type GoPluginMetaSchema = v.InferOutput<typeof GoPluginMetaSchema>

export const HardTimeoutMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    timeout: v.pipe(v.number(), v.integer()),
  }),
)

export type HardTimeoutMetaSchema = v.InferOutput<typeof HardTimeoutMetaSchema>

export const InternalMetaSchema = v.partial(
  v.object({ disabled: v.boolean(), method: v.string(), path: v.string() }),
)

export type InternalMetaSchema = v.InferOutput<typeof InternalMetaSchema>

export const MethodTransformMetaSchema = v.partial(
  v.object({ disabled: v.boolean(), method: v.string(), path: v.string(), to_method: v.string() }),
)

export type MethodTransformMetaSchema = v.InferOutput<typeof MethodTransformMetaSchema>

export const MockResponseMetaSchema = v.partial(
  v.object({
    body: v.string(),
    code: v.pipe(v.number(), v.integer()),
    disabled: v.boolean(),
    headers: v.nullable(v.record(v.string(), v.string())),
    ignore_case: v.boolean(),
    method: v.string(),
    path: v.string(),
  }),
)

export type MockResponseMetaSchema = v.InferOutput<typeof MockResponseMetaSchema>

export const PersistGraphQLMetaSchema = v.partial(
  v.object({
    method: v.string(),
    operation: v.string(),
    path: v.string(),
    variables: v.nullable(v.record(v.string(), v.any())),
  }),
)

export type PersistGraphQLMetaSchema = v.InferOutput<typeof PersistGraphQLMetaSchema>

export const RateLimitMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    per: v.number(),
    rate: v.number(),
  }),
)

export type RateLimitMetaSchema = v.InferOutput<typeof RateLimitMetaSchema>

export const RequestSizeMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    size_limit: v.pipe(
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

export type RequestSizeMetaSchema = v.InferOutput<typeof RequestSizeMetaSchema>

export const TemplateDataSchema = v.partial(
  v.object({
    enable_session: v.boolean(),
    input_type: v.picklist(['json', 'xml']),
    template_mode: v.picklist(['blob', 'file']),
    template_source: v.string(),
  }),
)

export type TemplateDataSchema = v.InferOutput<typeof TemplateDataSchema>

export const TemplateMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
    template_data: TemplateDataSchema,
  }),
)

export type TemplateMetaSchema = v.InferOutput<typeof TemplateMetaSchema>

export const HeaderInjectionMetaSchema = v.partial(
  v.object({
    act_on: v.boolean(),
    add_headers: v.nullable(v.record(v.string(), v.string())),
    delete_headers: v.nullable(v.array(v.string())),
    disabled: v.boolean(),
    method: v.string(),
    path: v.string(),
  }),
)

export type HeaderInjectionMetaSchema = v.InferOutput<typeof HeaderInjectionMetaSchema>

export const TransformJQMetaSchema = v.partial(
  v.object({ filter: v.string(), method: v.string(), path: v.string() }),
)

export type TransformJQMetaSchema = v.InferOutput<typeof TransformJQMetaSchema>

export const StringRegexMapSchema = v.partial(
  v.object({ match_rx: v.string(), reverse: v.boolean() }),
)

export type StringRegexMapSchema = v.InferOutput<typeof StringRegexMapSchema>

export const RoutingTriggerOptionsSchema = v.partial(
  v.object({
    header_matches: v.nullable(v.record(v.string(), StringRegexMapSchema)),
    path_part_matches: v.nullable(v.record(v.string(), StringRegexMapSchema)),
    payload_matches: StringRegexMapSchema,
    query_val_matches: v.nullable(v.record(v.string(), StringRegexMapSchema)),
    request_context_matches: v.nullable(v.record(v.string(), StringRegexMapSchema)),
    session_meta_matches: v.nullable(v.record(v.string(), StringRegexMapSchema)),
  }),
)

export type RoutingTriggerOptionsSchema = v.InferOutput<typeof RoutingTriggerOptionsSchema>

export const RoutingTriggerSchema = v.partial(
  v.object({
    on: v.picklist(['all', 'any']),
    options: RoutingTriggerOptionsSchema,
    rewrite_to: v.string(),
  }),
)

export type RoutingTriggerSchema = v.InferOutput<typeof RoutingTriggerSchema>

export const URLRewriteMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    match_pattern: v.string(),
    method: v.string(),
    path: v.string(),
    rewrite_to: v.string(),
    triggers: v.nullable(v.array(RoutingTriggerSchema)),
  }),
)

export type URLRewriteMetaSchema = v.InferOutput<typeof URLRewriteMetaSchema>

export const ValidatePathMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    error_response_code: v.pipe(v.number(), v.integer()),
    method: v.string(),
    path: v.string(),
    schema: v.nullable(v.record(v.string(), v.any())),
    schema_b64: v.string(),
  }),
)

export type ValidatePathMetaSchema = v.InferOutput<typeof ValidatePathMetaSchema>

export const ValidateRequestMetaSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    error_response_code: v.pipe(v.number(), v.integer()),
    method: v.string(),
    path: v.string(),
  }),
)

export type ValidateRequestMetaSchema = v.InferOutput<typeof ValidateRequestMetaSchema>

export const VirtualMetaSchema = v.partial(
  v.object({
    disabled: v.boolean(),
    function_source_type: v.picklist(['blob', 'file']),
    function_source_uri: v.string(),
    method: v.string(),
    path: v.string(),
    proxy_on_error: v.boolean(),
    response_function_name: v.string(),
    use_session: v.boolean(),
  }),
)

export type VirtualMetaSchema = v.InferOutput<typeof VirtualMetaSchema>

export const ExtendedPathsSetSchema = v.partial(
  v.object({
    advance_cache_config: v.array(CacheMetaSchema),
    black_list: v.array(EndPointMetaSchema),
    cache: v.array(v.string()),
    circuit_breakers: v.array(CircuitBreakerMetaSchema),
    do_not_track_endpoints: v.array(TrackEndpointMetaSchema),
    go_plugin: v.array(GoPluginMetaSchema),
    hard_timeouts: v.array(HardTimeoutMetaSchema),
    ignored: v.array(EndPointMetaSchema),
    internal: v.array(InternalMetaSchema),
    method_transforms: v.array(MethodTransformMetaSchema),
    mock_response: v.array(MockResponseMetaSchema),
    persist_graphql: v.nullable(v.array(PersistGraphQLMetaSchema)),
    rate_limit: v.nullable(v.array(RateLimitMetaSchema)),
    size_limits: v.array(RequestSizeMetaSchema),
    track_endpoints: v.array(TrackEndpointMetaSchema),
    transform: v.array(TemplateMetaSchema),
    transform_headers: v.array(HeaderInjectionMetaSchema),
    transform_jq: v.array(TransformJQMetaSchema),
    transform_jq_response: v.array(TransformJQMetaSchema),
    transform_response: v.array(TemplateMetaSchema),
    transform_response_headers: v.array(HeaderInjectionMetaSchema),
    url_rewrites: v.array(URLRewriteMetaSchema),
    validate_json: v.array(ValidatePathMetaSchema),
    validate_request: v.array(ValidateRequestMetaSchema),
    virtual: v.array(VirtualMetaSchema),
    white_list: v.array(EndPointMetaSchema),
  }),
)

export type ExtendedPathsSetSchema = v.InferOutput<typeof ExtendedPathsSetSchema>

export const VersionInfoSchema = v.partial(
  v.object({
    expires: v.string(),
    extended_paths: ExtendedPathsSetSchema,
    global_headers: v.nullable(v.record(v.string(), v.string())),
    global_headers_disabled: v.boolean(),
    global_headers_remove: v.nullable(v.array(v.string())),
    global_response_headers: v.nullable(v.record(v.string(), v.string())),
    global_response_headers_disabled: v.boolean(),
    global_response_headers_remove: v.nullable(v.array(v.string())),
    global_size_limit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignore_endpoint_case: v.boolean(),
    name: v.string(),
    override_target: v.string(),
    paths: v.partial(
      v.object({
        black_list: v.nullable(v.array(v.string())),
        ignored: v.nullable(v.array(v.string())),
        white_list: v.nullable(v.array(v.string())),
      }),
    ),
    use_extended_paths: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
)

export type VersionInfoSchema = v.InferOutput<typeof VersionInfoSchema>

export const VersionDataSchema = v.partial(
  v.object({
    default_version: v.string(),
    not_versioned: v.boolean(),
    versions: v.nullable(v.record(v.string(), VersionInfoSchema)),
  }),
)

export type VersionDataSchema = v.InferOutput<typeof VersionDataSchema>

export const ErrorMatcherSchema = v.partial(
  v.object({
    body_field: v.string(),
    body_value: v.string(),
    flag: v.string(),
    message_pattern: v.string(),
  }),
)

export type ErrorMatcherSchema = v.InferOutput<typeof ErrorMatcherSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    body: v.string(),
    headers: v.nullable(v.record(v.string(), v.string())),
    message: v.string(),
    status_code: v.pipe(v.number(), v.integer()),
    template: v.string(),
  }),
)

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const ErrorOverrideSchema = v.partial(
  v.object({ match: ErrorMatcherSchema, response: ErrorResponseSchema }),
)

export type ErrorOverrideSchema = v.InferOutput<typeof ErrorOverrideSchema>

export const APIDefinitionSchema = v.partial(
  v.object({
    CORS: CORSConfigSchema,
    active: v.boolean(),
    allowed_ips: v.nullable(v.array(v.string())),
    analytics_plugin: AnalyticsPluginConfigSchema,
    api_id: v.string(),
    auth: AuthConfigSchema,
    auth_configs: v.nullable(v.record(v.string(), AuthConfigSchema)),
    auth_provider: AuthProviderMetaSchema,
    base_identity_provided_by: v.string(),
    basic_auth: v.partial(
      v.object({
        body_password_regexp: v.string(),
        body_user_regexp: v.string(),
        cache_ttl: v.pipe(v.number(), v.integer()),
        disable_caching: v.boolean(),
        extract_from_body: v.boolean(),
      }),
    ),
    blacklisted_ips: v.nullable(v.array(v.string())),
    cache_options: CacheOptionsSchema,
    certificate_pinning_disabled: v.boolean(),
    certificates: v.nullable(v.array(v.string())),
    client_certificates: v.nullable(v.array(v.string())),
    config_data: v.nullable(v.record(v.string(), v.any())),
    config_data_disabled: v.boolean(),
    custom_middleware: MiddlewareSectionSchema,
    custom_middleware_bundle: v.string(),
    custom_middleware_bundle_disabled: v.boolean(),
    custom_plugin_auth_enabled: v.boolean(),
    definition: VersionDefinitionSchema,
    detailed_tracing: v.boolean(),
    disable_quota: v.boolean(),
    disable_rate_limit: v.boolean(),
    do_not_track: v.boolean(),
    domain: v.string(),
    domain_disabled: v.boolean(),
    dont_set_quota_on_create: v.boolean(),
    enable_batch_request_support: v.boolean(),
    enable_context_vars: v.boolean(),
    enable_coprocess_auth: v.boolean(),
    enable_detailed_recording: v.boolean(),
    enable_ip_blacklisting: v.boolean(),
    enable_ip_whitelisting: v.boolean(),
    enable_jwt: v.boolean(),
    enable_proxy_protocol: v.boolean(),
    enable_signature_checking: v.boolean(),
    event_handlers: EventHandlerMetaConfigSchema,
    expiration: v.string(),
    expire_analytics_after: v.pipe(v.number(), v.integer()),
    external_oauth: ExternalOAuthSchema,
    global_rate_limit: GlobalRateLimitSchema,
    graphql: GraphQLConfigSchema,
    hmac_allowed_algorithms: v.nullable(v.array(v.string())),
    hmac_allowed_clock_skew: v.number(),
    id: v.string(),
    idp_client_id_mapping_disabled: v.boolean(),
    internal: v.boolean(),
    is_oas: v.boolean(),
    jwt_client_base_field: v.string(),
    jwt_default_policies: v.nullable(v.array(v.string())),
    jwt_expires_at_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    jwt_identity_base_field: v.string(),
    jwt_issued_at_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    jwt_not_before_validation_skew: v.pipe(v.number(), v.integer(), v.minValue(0)),
    jwt_policy_field_name: v.string(),
    jwt_scope_claim_name: v.string(),
    jwt_scope_to_policy_mapping: v.nullable(v.record(v.string(), v.string())),
    jwt_signing_method: v.string(),
    jwt_skip_kid: v.boolean(),
    jwt_source: v.string(),
    listen_port: v.pipe(v.number(), v.integer()),
    name: v.string(),
    notifications: NotificationsManagerSchema,
    oauth_meta: v.partial(
      v.object({
        allowed_access_types: v.nullable(v.array(v.string())),
        allowed_authorize_types: v.nullable(v.array(v.string())),
        auth_login_redirect: v.string(),
      }),
    ),
    openid_options: OpenIDOptionsSchema,
    org_id: v.string(),
    pinned_public_keys: v.nullable(v.record(v.string(), v.string())),
    protocol: v.string(),
    proxy: ProxyConfigSchema,
    request_signing: RequestSigningMetaSchema,
    response_processors: v.nullable(v.array(ResponseProcessorSchema)),
    scopes: ScopesSchema,
    session_lifetime: v.pipe(v.number(), v.integer()),
    session_lifetime_respects_key_expiration: v.boolean(),
    session_provider: SessionProviderMetaSchema,
    slug: v.string(),
    strip_auth_data: v.boolean(),
    tag_headers: v.nullable(v.array(v.string())),
    tags: v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['Default', 'v1']] })),
    tags_disabled: v.boolean(),
    upstream_certificates: v.nullable(v.record(v.string(), v.string())),
    upstream_certificates_disabled: v.boolean(),
    uptime_tests: UptimeTestsSchema,
    use_basic_auth: v.boolean(),
    use_go_plugin_auth: v.boolean(),
    use_keyless: v.boolean(),
    use_mutual_tls_auth: v.boolean(),
    use_oauth2: v.boolean(),
    use_openid: v.boolean(),
    use_standard_auth: v.boolean(),
    version_data: VersionDataSchema,
    error_overrides: v.nullable(v.record(v.string(), v.array(ErrorOverrideSchema))),
    error_overrides_disabled: v.boolean(),
  }),
)

export type APIDefinitionSchema = v.InferOutput<typeof APIDefinitionSchema>

export const RateLimitSmoothingSchema = v.nullable(
  v.partial(
    v.object({
      delay: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
      step: v.pipe(v.number(), v.integer()),
      threshold: v.pipe(v.number(), v.integer()),
      trigger: v.number(),
    }),
  ),
)

export type RateLimitSmoothingSchema = v.InferOutput<typeof RateLimitSmoothingSchema>

export const APILimitSchema = v.partial(
  v.object({
    max_query_depth: v.pipe(v.number(), v.integer()),
    per: v.number(),
    quota_max: v.pipe(v.number(), v.integer()),
    quota_remaining: v.pipe(v.number(), v.integer()),
    quota_renewal_rate: v.pipe(v.number(), v.integer()),
    quota_renews: v.pipe(v.number(), v.integer()),
    rate: v.number(),
    smoothing: RateLimitSmoothingSchema,
    throttle_interval: v.number(),
    throttle_retry_limit: v.pipe(v.number(), v.integer()),
  }),
)

export type APILimitSchema = v.InferOutput<typeof APILimitSchema>

export const GraphqlTypeSchema = v.partial(
  v.object({ fields: v.nullable(v.array(v.string())), name: v.string() }),
)

export type GraphqlTypeSchema = v.InferOutput<typeof GraphqlTypeSchema>

export const BodyFieldMatchSchema = v.pipe(
  v.partial(
    v.object({
      match_rx: v.pipe(
        v.string(),
        v.description(
          "The regular expression the field's values are matched against. Empty places no constraint on the value.",
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description('The field\'s path in gjson syntax, e.g. "customer.id".'),
      ),
      reverse: v.pipe(
        v.boolean(),
        v.description('Inverts the rule. With an empty match_rx, the field must be absent.'),
      ),
    }),
  ),
  v.description('A rule applied to one field of a JSON request body.'),
)

export type BodyFieldMatchSchema = v.InferOutput<typeof BodyFieldMatchSchema>

export const AccessConditionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      body_field_matches: v.pipe(
        v.nullable(v.array(BodyFieldMatchSchema)),
        v.description(
          'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
        ),
        v.metadata({ examples: [[{ match_rx: '^[0-9]+$', path: 'customer.id' }]] }),
      ),
      header_matches: v.pipe(
        v.nullable(v.record(v.string(), StringRegexMapSchema)),
        v.description('Matches on request headers, keyed by header name.'),
      ),
      path_part_matches: v.pipe(
        v.nullable(v.record(v.string(), StringRegexMapSchema)),
        v.description('Matches on segments of the request path, keyed by rule name.'),
      ),
      payload_matches: StringRegexMapSchema,
      query_val_matches: v.pipe(
        v.nullable(v.record(v.string(), StringRegexMapSchema)),
        v.description('Matches on query string parameters, keyed by parameter name.'),
        v.metadata({ examples: [{ persnbr: { match_rx: '', reverse: true } }] }),
      ),
      request_context_matches: v.pipe(
        v.nullable(v.record(v.string(), StringRegexMapSchema)),
        v.description('Matches on values set on the request by earlier middleware, keyed by name.'),
      ),
      session_meta_matches: v.pipe(
        v.nullable(v.record(v.string(), StringRegexMapSchema)),
        v.description("Matches on the session's metadata, keyed by metadata key."),
      ),
    }),
  ),
  v.description(
    'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
  ),
)

export type AccessConditionOptionsSchema = v.InferOutput<typeof AccessConditionOptionsSchema>

export const AccessConditionSchema = v.pipe(
  v.partial(
    v.object({
      on: v.pipe(
        v.picklist(['all', 'any', '']),
        v.description(
          'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
        ),
      ),
      options: AccessConditionOptionsSchema,
    }),
  ),
  v.description(
    'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
  ),
)

export type AccessConditionSchema = v.InferOutput<typeof AccessConditionSchema>

export const AccessSpecSchema = v.partial(
  v.object({
    conditions: v.pipe(
      v.nullable(v.array(AccessConditionSchema)),
      v.description(
        'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
      ),
    ),
    methods: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['GET', 'POST', 'DELETE', 'PUT']] }),
    ),
    url: v.pipe(v.string(), v.metadata({ examples: ['anything/rate-limit-1-per-5'] })),
  }),
)

export type AccessSpecSchema = v.InferOutput<typeof AccessSpecSchema>

export const RateLimitType2Schema = v.partial(
  v.object({ per: v.number(), rate: v.number(), smoothing: RateLimitSmoothingSchema }),
)

export type RateLimitType2Schema = v.InferOutput<typeof RateLimitType2Schema>

export const EndpointMethodSchema = v.partial(
  v.object({ limit: RateLimitType2Schema, name: v.string() }),
)

export type EndpointMethodSchema = v.InferOutput<typeof EndpointMethodSchema>

export const EndpointMethodsSchema = v.array(EndpointMethodSchema)

export type EndpointMethodsSchema = v.InferOutput<typeof EndpointMethodsSchema>

export const EndpointSchema = v.partial(
  v.object({ methods: EndpointMethodsSchema, path: v.string() }),
)

export type EndpointSchema = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.array(EndpointSchema)

export type EndpointsSchema = v.InferOutput<typeof EndpointsSchema>

export const FieldLimitsSchema = v.partial(
  v.object({ max_query_depth: v.pipe(v.number(), v.integer()) }),
)

export type FieldLimitsSchema = v.InferOutput<typeof FieldLimitsSchema>

export const FieldAccessDefinitionSchema = v.partial(
  v.object({ field_name: v.string(), limits: FieldLimitsSchema, type_name: v.string() }),
)

export type FieldAccessDefinitionSchema = v.InferOutput<typeof FieldAccessDefinitionSchema>

export const AccessDefinitionSchema = v.partial(
  v.object({
    allowance_scope: v.pipe(
      v.string(),
      v.metadata({ examples: ['d371b83b249845a2497ab9a947fd6210'] }),
    ),
    allowed_types: v.nullable(v.array(GraphqlTypeSchema)),
    allowed_urls: v.nullable(v.array(AccessSpecSchema)),
    api_id: v.pipe(v.string(), v.metadata({ examples: ['d1dfc6a927a046c54c0ed470f19757cc'] })),
    api_name: v.pipe(v.string(), v.metadata({ examples: ['Rate Limit Proxy API'] })),
    disable_introspection: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    endpoints: EndpointsSchema,
    field_access_rights: v.nullable(v.array(FieldAccessDefinitionSchema)),
    limit: APILimitSchema,
    restricted_types: v.nullable(v.array(GraphqlTypeSchema)),
    versions: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['Default', 'v2']] }),
    ),
  }),
)

export type AccessDefinitionSchema = v.InferOutput<typeof AccessDefinitionSchema>

export const AllowanceSchema = v.partial(
  v.object({ enabled: v.boolean(), ignoreCase: v.boolean() }),
)

export type AllowanceSchema = v.InferOutput<typeof AllowanceSchema>

export const ApiAllKeysSchema = v.partial(v.object({ keys: v.nullable(v.array(v.string())) }))

export type ApiAllKeysSchema = v.InferOutput<typeof ApiAllKeysSchema>

export const ApiModifyKeySuccessSchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.metadata({ examples: ['modified'] })),
    key: v.pipe(v.string(), v.metadata({ examples: ['b13d928b9972bd18'] })),
    key_hash: v.string(),
    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
  }),
)

export type ApiModifyKeySuccessSchema = v.InferOutput<typeof ApiModifyKeySuccessSchema>

export const ApiStatusMessageSchema = v.partial(
  v.object({ message: v.string(), status: v.string() }),
)

export type ApiStatusMessageSchema = v.InferOutput<typeof ApiStatusMessageSchema>

export const AuthSourceSchema = v.partial(v.object({ enabled: v.boolean(), name: v.string() }))

export type AuthSourceSchema = v.InferOutput<typeof AuthSourceSchema>

export const AuthSourcesSchema = v.partial(
  v.object({ cookie: AuthSourceSchema, header: AuthSourceSchema, query: AuthSourceSchema }),
)

export type AuthSourcesSchema = v.InferOutput<typeof AuthSourcesSchema>

export const IDExtractorConfigSchema = v.partial(
  v.object({
    formParamName: v.string(),
    headerName: v.string(),
    regexp: v.string(),
    regexpMatchIndex: v.pipe(v.number(), v.integer()),
    xPathExp: v.string(),
  }),
)

export type IDExtractorConfigSchema = v.InferOutput<typeof IDExtractorConfigSchema>

export const IDExtractorSchema = v.partial(
  v.object({
    config: IDExtractorConfigSchema,
    enabled: v.boolean(),
    source: v.string(),
    with: v.string(),
  }),
)

export type IDExtractorSchema = v.InferOutput<typeof IDExtractorSchema>

export const AuthenticationPluginSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    functionName: v.string(),
    idExtractor: IDExtractorSchema,
    path: v.string(),
    rawBodyOnly: v.boolean(),
  }),
)

export type AuthenticationPluginSchema = v.InferOutput<typeof AuthenticationPluginSchema>

export const CustomPluginAuthenticationSchema = v.partial(
  v.object({
    AuthSources: AuthSourcesSchema,
    config: AuthenticationPluginSchema,
    enabled: v.boolean(),
  }),
)

export type CustomPluginAuthenticationSchema = v.InferOutput<
  typeof CustomPluginAuthenticationSchema
>

export const HMACSchema = v.partial(
  v.object({
    AuthSources: AuthSourcesSchema,
    allowedAlgorithms: v.array(v.string()),
    allowedClockSkew: v.number(),
    enabled: v.boolean(),
  }),
)

export type HMACSchema = v.InferOutput<typeof HMACSchema>

export const ClientToPolicySchema = v.partial(
  v.object({ clientId: v.string(), policyId: v.string() }),
)

export type ClientToPolicySchema = v.InferOutput<typeof ClientToPolicySchema>

export const ProviderType2Schema = v.partial(
  v.object({ clientToPolicyMapping: v.array(ClientToPolicySchema), issuer: v.string() }),
)

export type ProviderType2Schema = v.InferOutput<typeof ProviderType2Schema>

export const ScopeToPolicySchema = v.partial(v.object({ policyId: v.string(), scope: v.string() }))

export type ScopeToPolicySchema = v.InferOutput<typeof ScopeToPolicySchema>

export const ScopesType2Schema = v.partial(
  v.object({ claimName: v.string(), scopeToPolicyMapping: v.array(ScopeToPolicySchema) }),
)

export type ScopesType2Schema = v.InferOutput<typeof ScopesType2Schema>

export const OIDCSchema = v.partial(
  v.object({
    AuthSources: AuthSourcesSchema,
    enabled: v.boolean(),
    providers: v.array(ProviderType2Schema),
    scopes: ScopesType2Schema,
    segregateByClientId: v.boolean(),
  }),
)

export type OIDCSchema = v.InferOutput<typeof OIDCSchema>

export const SecuritySchemesSchema = v.record(v.string(), v.any())

export type SecuritySchemesSchema = v.InferOutput<typeof SecuritySchemesSchema>

export const AuthenticationSchema = v.partial(
  v.object({
    baseIdentityProvider: v.string(),
    custom: CustomPluginAuthenticationSchema,
    enabled: v.boolean(),
    hmac: HMACSchema,
    oidc: OIDCSchema,
    securitySchemes: SecuritySchemesSchema,
    stripAuthorizationData: v.boolean(),
  }),
)

export type AuthenticationSchema = v.InferOutput<typeof AuthenticationSchema>

export const BasicAuthDataSchema = v.partial(
  v.object({ hash_type: v.string(), password: v.string() }),
)

export type BasicAuthDataSchema = v.InferOutput<typeof BasicAuthDataSchema>

export const HttpHeaderSchema = v.record(v.string(), v.array(v.string()))

export type HttpHeaderSchema = v.InferOutput<typeof HttpHeaderSchema>

export const BatchReplyUnitSchema = v.partial(
  v.object({
    body: v.string(),
    code: v.pipe(v.number(), v.integer()),
    headers: HttpHeaderSchema,
    relative_url: v.string(),
  }),
)

export type BatchReplyUnitSchema = v.InferOutput<typeof BatchReplyUnitSchema>

export const RequestDefinitionSchema = v.partial(
  v.object({
    body: v.string(),
    headers: v.nullable(v.record(v.string(), v.string())),
    method: v.string(),
    relative_url: v.string(),
  }),
)

export type RequestDefinitionSchema = v.InferOutput<typeof RequestDefinitionSchema>

export const BatchRequestStructureSchema = v.partial(
  v.object({
    requests: v.nullable(v.array(RequestDefinitionSchema)),
    suppress_parallel_execution: v.boolean(),
  }),
)

export type BatchRequestStructureSchema = v.InferOutput<typeof BatchRequestStructureSchema>

export const BooleanQueryParamSchema = v.pipe(v.boolean(), v.metadata({ examples: [true] }))

export type BooleanQueryParamSchema = v.InferOutput<typeof BooleanQueryParamSchema>

export const CORSSchema = v.partial(
  v.object({
    allowCredentials: v.boolean(),
    allowedHeaders: v.array(v.string()),
    allowedMethods: v.array(v.string()),
    allowedOrigins: v.array(v.string()),
    debug: v.boolean(),
    enabled: v.boolean(),
    exposedHeaders: v.array(v.string()),
    maxAge: v.pipe(v.number(), v.integer()),
    optionsPassthrough: v.boolean(),
  }),
)

export type CORSSchema = v.InferOutput<typeof CORSSchema>

export const CacheSchema = v.partial(
  v.object({
    cacheAllSafeRequests: v.boolean(),
    cacheByHeaders: v.array(v.string()),
    cacheResponseCodes: v.array(v.pipe(v.number(), v.integer())),
    controlTTLHeaderName: v.string(),
    enableUpstreamCacheControl: v.boolean(),
    enabled: v.boolean(),
    timeout: v.pipe(v.number(), v.integer()),
  }),
)

export type CacheSchema = v.InferOutput<typeof CacheSchema>

export const CachePluginSchema = v.partial(
  v.object({
    cacheByRegex: v.string(),
    cacheResponseCodes: v.array(v.pipe(v.number(), v.integer())),
    enabled: v.boolean(),
    timeout: v.pipe(v.number(), v.integer()),
  }),
)

export type CachePluginSchema = v.InferOutput<typeof CachePluginSchema>

export const PinnedPublicKeySchema = v.partial(
  v.object({ domain: v.string(), publicKeys: v.nullable(v.array(v.string())) }),
)

export type PinnedPublicKeySchema = v.InferOutput<typeof PinnedPublicKeySchema>

export const PinnedPublicKeysSchema = v.nullable(v.array(PinnedPublicKeySchema))

export type PinnedPublicKeysSchema = v.InferOutput<typeof PinnedPublicKeysSchema>

export const CertificatePinningSchema = v.partial(
  v.object({ domainToPublicKeysMapping: PinnedPublicKeysSchema, enabled: v.boolean() }),
)

export type CertificatePinningSchema = v.InferOutput<typeof CertificatePinningSchema>

export const PkixNameSchema = v.object({})

export type PkixNameSchema = v.InferOutput<typeof PkixNameSchema>

export const CertsCertificateMetaSchema = v.partial(
  v.object({
    dns_names: v.pipe(v.array(v.string()), v.metadata({ examples: [['.*tyk.io']] })),
    fingerprint: v.pipe(
      v.string(),
      v.metadata({
        examples: ['7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90'],
      }),
    ),
    has_private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    id: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        ],
      }),
    ),
    is_ca: v.boolean(),
    issuer: PkixNameSchema,
    not_after: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2034-03-26T08:46:37Z'] }),
    ),
    not_before: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-03-25T08:46:37Z'] }),
    ),
    subject: PkixNameSchema,
  }),
)

export type CertsCertificateMetaSchema = v.InferOutput<typeof CertsCertificateMetaSchema>

export const CircuitBreakerSchema = v.partial(
  v.object({
    coolDownPeriod: v.pipe(v.number(), v.integer()),
    enabled: v.boolean(),
    halfOpenStateEnabled: v.boolean(),
    sampleSize: v.pipe(v.number(), v.integer()),
    threshold: v.number(),
  }),
)

export type CircuitBreakerSchema = v.InferOutput<typeof CircuitBreakerSchema>

export const ClientCertificatesSchema = v.partial(
  v.object({ allowlist: v.nullable(v.array(v.string())), enabled: v.boolean() }),
)

export type ClientCertificatesSchema = v.InferOutput<typeof ClientCertificatesSchema>

export const ContextVariablesSchema = v.partial(v.object({ enabled: v.boolean() }))

export type ContextVariablesSchema = v.InferOutput<typeof ContextVariablesSchema>

export const CustomPluginSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    functionName: v.string(),
    path: v.string(),
    rawBodyOnly: v.boolean(),
    requireSession: v.boolean(),
  }),
)

export type CustomPluginSchema = v.InferOutput<typeof CustomPluginSchema>

export const CustomPluginsSchema = v.array(CustomPluginSchema)

export type CustomPluginsSchema = v.InferOutput<typeof CustomPluginsSchema>

export const DetailedActivityLogsSchema = v.partial(v.object({ enabled: v.boolean() }))

export type DetailedActivityLogsSchema = v.InferOutput<typeof DetailedActivityLogsSchema>

export const DetailedTracingSchema = v.partial(v.object({ enabled: v.boolean() }))

export type DetailedTracingSchema = v.InferOutput<typeof DetailedTracingSchema>

export const DomainSchema = v.partial(
  v.object({ certificates: v.array(v.string()), enabled: v.boolean(), name: v.string() }),
)

export type DomainSchema = v.InferOutput<typeof DomainSchema>

export const DomainToCertificateSchema = v.partial(
  v.object({ certificate: v.string(), domain: v.string() }),
)

export type DomainToCertificateSchema = v.InferOutput<typeof DomainToCertificateSchema>

export const EndpointPostPluginSchema = v.partial(
  v.object({ enabled: v.boolean(), functionName: v.string(), name: v.string(), path: v.string() }),
)

export type EndpointPostPluginSchema = v.InferOutput<typeof EndpointPostPluginSchema>

export const EndpointPostPluginsSchema = v.array(EndpointPostPluginSchema)

export type EndpointPostPluginsSchema = v.InferOutput<typeof EndpointPostPluginsSchema>

export const EnforceTimeoutSchema = v.partial(
  v.object({ enabled: v.boolean(), value: v.pipe(v.number(), v.integer()) }),
)

export type EnforceTimeoutSchema = v.InferOutput<typeof EnforceTimeoutSchema>

export const EventHandlerSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    id: v.string(),
    name: v.string(),
    trigger: v.string(),
    type: v.string(),
  }),
)

export type EventHandlerSchema = v.InferOutput<typeof EventHandlerSchema>

export const EventHandlersSchema = v.array(EventHandlerSchema)

export type EventHandlersSchema = v.InferOutput<typeof EventHandlersSchema>

export const FromOASExamplesSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    contentType: v.string(),
    enabled: v.boolean(),
    exampleName: v.string(),
  }),
)

export type FromOASExamplesSchema = v.InferOutput<typeof FromOASExamplesSchema>

export const GatewayTagsSchema = v.partial(
  v.object({ enabled: v.boolean(), tags: v.nullable(v.array(v.string())) }),
)

export type GatewayTagsSchema = v.InferOutput<typeof GatewayTagsSchema>

export const PluginBundleSchema = v.partial(v.object({ enabled: v.boolean(), path: v.string() }))

export type PluginBundleSchema = v.InferOutput<typeof PluginBundleSchema>

export const PluginConfigDataSchema = v.partial(
  v.object({ enabled: v.boolean(), value: v.nullable(v.record(v.string(), v.any())) }),
)

export type PluginConfigDataSchema = v.InferOutput<typeof PluginConfigDataSchema>

export const PluginConfigSchema = v.partial(
  v.object({ bundle: PluginBundleSchema, data: PluginConfigDataSchema, driver: v.string() }),
)

export type PluginConfigSchema = v.InferOutput<typeof PluginConfigSchema>

export const PostAuthenticationPluginSchema = v.partial(v.object({ plugins: CustomPluginsSchema }))

export type PostAuthenticationPluginSchema = v.InferOutput<typeof PostAuthenticationPluginSchema>

export const PostPluginSchema = v.partial(v.object({ plugins: CustomPluginsSchema }))

export type PostPluginSchema = v.InferOutput<typeof PostPluginSchema>

export const PrePluginSchema = v.partial(v.object({ plugins: CustomPluginsSchema }))

export type PrePluginSchema = v.InferOutput<typeof PrePluginSchema>

export const ResponsePluginSchema = v.partial(v.object({ plugins: CustomPluginsSchema }))

export type ResponsePluginSchema = v.InferOutput<typeof ResponsePluginSchema>

export const TrafficLogsSchema = v.partial(v.object({ enabled: v.boolean() }))

export type TrafficLogsSchema = v.InferOutput<typeof TrafficLogsSchema>

export const HeaderSchema = v.partial(v.object({ name: v.string(), value: v.string() }))

export type HeaderSchema = v.InferOutput<typeof HeaderSchema>

export const HeadersSchema = v.array(HeaderSchema)

export type HeadersSchema = v.InferOutput<typeof HeadersSchema>

export const TransformHeadersSchema = v.partial(
  v.object({ add: HeadersSchema, enabled: v.boolean(), remove: v.array(v.string()) }),
)

export type TransformHeadersSchema = v.InferOutput<typeof TransformHeadersSchema>

export const GlobalSchema = v.partial(
  v.object({
    cache: CacheSchema,
    contextVariables: ContextVariablesSchema,
    cors: CORSSchema,
    pluginConfig: PluginConfigSchema,
    postAuthenticationPlugin: PostAuthenticationPluginSchema,
    postAuthenticationPlugins: CustomPluginsSchema,
    postPlugin: PostPluginSchema,
    postPlugins: CustomPluginsSchema,
    prePlugin: PrePluginSchema,
    prePlugins: CustomPluginsSchema,
    responsePlugin: ResponsePluginSchema,
    responsePlugins: CustomPluginsSchema,
    trafficLogs: TrafficLogsSchema,
    transformRequestHeaders: TransformHeadersSchema,
    transformResponseHeaders: TransformHeadersSchema,
  }),
)

export type GlobalSchema = v.InferOutput<typeof GlobalSchema>

export const GraphAccessDefinitionSchema = v.object({})

export type GraphAccessDefinitionSchema = v.InferOutput<typeof GraphAccessDefinitionSchema>

export const HealthCheckItemSchema = v.partial(
  v.object({
    componentId: v.string(),
    componentType: v.string(),
    output: v.string(),
    status: v.picklist(['pass', 'fail', 'warn']),
    time: v.string(),
  }),
)

export type HealthCheckItemSchema = v.InferOutput<typeof HealthCheckItemSchema>

export const HealthCheckResponseSchema = v.partial(
  v.object({
    description: v.string(),
    details: v.record(v.string(), HealthCheckItemSchema),
    output: v.string(),
    status: v.picklist(['pass', 'fail', 'warn']),
    version: v.string(),
  }),
)

export type HealthCheckResponseSchema = v.InferOutput<typeof HealthCheckResponseSchema>

export const StateSchema = v.partial(v.object({ active: v.boolean(), internal: v.boolean() }))

export type StateSchema = v.InferOutput<typeof StateSchema>

export const VersionToIDSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type VersionToIDSchema = v.InferOutput<typeof VersionToIDSchema>

export const VersioningSchema = v.partial(
  v.object({
    default: v.string(),
    enabled: v.boolean(),
    fallbackToDefault: v.boolean(),
    key: v.string(),
    location: v.string(),
    name: v.string(),
    stripVersioningData: v.boolean(),
    urlVersioningPattern: v.string(),
    versions: v.nullable(v.array(VersionToIDSchema)),
  }),
)

export type VersioningSchema = v.InferOutput<typeof VersioningSchema>

export const InfoSchema = v.partial(
  v.object({
    dbId: v.string(),
    expiration: v.string(),
    id: v.string(),
    name: v.string(),
    orgId: v.string(),
    state: StateSchema,
    versioning: VersioningSchema,
  }),
)

export type InfoSchema = v.InferOutput<typeof InfoSchema>

export const InternalSchema = v.partial(v.object({ enabled: v.boolean() }))

export type InternalSchema = v.InferOutput<typeof InternalSchema>

export const JWTDataSchema = v.partial(v.object({ secret: v.string() }))

export type JWTDataSchema = v.InferOutput<typeof JWTDataSchema>

export const ListenPathSchema = v.partial(v.object({ strip: v.boolean(), value: v.string() }))

export type ListenPathSchema = v.InferOutput<typeof ListenPathSchema>

export const TrackEndpointSchema = v.partial(v.object({ enabled: v.boolean() }))

export type TrackEndpointSchema = v.InferOutput<typeof TrackEndpointSchema>

export const MockResponseSchema = v.partial(
  v.object({
    body: v.string(),
    code: v.pipe(v.number(), v.integer()),
    enabled: v.boolean(),
    fromOASExamples: FromOASExamplesSchema,
    headers: HeadersSchema,
  }),
)

export type MockResponseSchema = v.InferOutput<typeof MockResponseSchema>

export const RateLimitEndpointSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    per: v.pipe(v.number(), v.integer()),
    rate: v.pipe(v.number(), v.integer()),
  }),
)

export type RateLimitEndpointSchema = v.InferOutput<typeof RateLimitEndpointSchema>

export const RequestSizeLimitSchema = v.partial(
  v.object({ enabled: v.boolean(), value: v.pipe(v.number(), v.integer()) }),
)

export type RequestSizeLimitSchema = v.InferOutput<typeof RequestSizeLimitSchema>

export const TransformBodySchema = v.partial(
  v.object({ body: v.string(), enabled: v.boolean(), format: v.string(), path: v.string() }),
)

export type TransformBodySchema = v.InferOutput<typeof TransformBodySchema>

export const TransformRequestMethodSchema = v.partial(
  v.object({ enabled: v.boolean(), toMethod: v.string() }),
)

export type TransformRequestMethodSchema = v.InferOutput<typeof TransformRequestMethodSchema>

export const URLRewriteRuleSchema = v.partial(
  v.object({ in: v.string(), name: v.string(), negate: v.boolean(), pattern: v.string() }),
)

export type URLRewriteRuleSchema = v.InferOutput<typeof URLRewriteRuleSchema>

export const URLRewriteTriggerSchema = v.partial(
  v.object({ condition: v.string(), rewriteTo: v.string(), rules: v.array(URLRewriteRuleSchema) }),
)

export type URLRewriteTriggerSchema = v.InferOutput<typeof URLRewriteTriggerSchema>

export const URLRewriteSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    pattern: v.string(),
    rewriteTo: v.string(),
    triggers: v.array(URLRewriteTriggerSchema),
  }),
)

export type URLRewriteSchema = v.InferOutput<typeof URLRewriteSchema>

export const ValidateRequestSchema = v.partial(
  v.object({ enabled: v.boolean(), errorResponseCode: v.pipe(v.number(), v.integer()) }),
)

export type ValidateRequestSchema = v.InferOutput<typeof ValidateRequestSchema>

export const VirtualEndpointSchema = v.partial(
  v.object({
    body: v.string(),
    enabled: v.boolean(),
    functionName: v.string(),
    name: v.string(),
    path: v.string(),
    proxyOnError: v.boolean(),
    requireSession: v.boolean(),
  }),
)

export type VirtualEndpointSchema = v.InferOutput<typeof VirtualEndpointSchema>

export const OperationSchema = v.partial(
  v.object({
    allow: AllowanceSchema,
    block: AllowanceSchema,
    cache: CachePluginSchema,
    circuitBreaker: CircuitBreakerSchema,
    doNotTrackEndpoint: TrackEndpointSchema,
    enforceTimeout: EnforceTimeoutSchema,
    ignoreAuthentication: AllowanceSchema,
    internal: InternalSchema,
    mockResponse: MockResponseSchema,
    postPlugins: EndpointPostPluginsSchema,
    rateLimit: RateLimitEndpointSchema,
    requestSizeLimit: RequestSizeLimitSchema,
    trackEndpoint: TrackEndpointSchema,
    transformRequestBody: TransformBodySchema,
    transformRequestHeaders: TransformHeadersSchema,
    transformRequestMethod: TransformRequestMethodSchema,
    transformResponseBody: TransformBodySchema,
    transformResponseHeaders: TransformHeadersSchema,
    urlRewrite: URLRewriteSchema,
    validateRequest: ValidateRequestSchema,
    virtualEndpoint: VirtualEndpointSchema,
  }),
)

export type OperationSchema = v.InferOutput<typeof OperationSchema>

export const OperationsSchema = v.record(v.string(), OperationSchema)

export type OperationsSchema = v.InferOutput<typeof OperationsSchema>

export const MiddlewareSchema = v.partial(
  v.object({ global: GlobalSchema, operations: OperationsSchema }),
)

export type MiddlewareSchema = v.InferOutput<typeof MiddlewareSchema>

export const MonitorSchema = v.partial(
  v.object({
    trigger_limits: v.pipe(
      v.nullable(v.array(v.number())),
      v.metadata({ examples: [[80, 60, 50]] }),
    ),
  }),
)

export type MonitorSchema = v.InferOutput<typeof MonitorSchema>

export const MutualTLSSchema = v.partial(
  v.object({
    domainToCertificateMapping: v.nullable(v.array(DomainToCertificateSchema)),
    enabled: v.boolean(),
  }),
)

export type MutualTLSSchema = v.InferOutput<typeof MutualTLSSchema>

export const NewClientRequestSchema = v.partial(
  v.object({
    api_id: v.pipe(v.string(), v.metadata({ examples: ['keyless'] })),
    client_id: v.pipe(v.string(), v.metadata({ examples: ['2a06b398c17f46908de3dffcb71ef87b'] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['google client login'] })),
    meta_data: v.nullable(v.record(v.string(), v.string())),
    policy_id: v.string(),
    redirect_uri: v.pipe(v.string(), v.metadata({ examples: ['https://httpbin.org/ip'] })),
    secret: v.pipe(
      v.string(),
      v.metadata({ examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'] }),
    ),
  }),
)

export type NewClientRequestSchema = v.InferOutput<typeof NewClientRequestSchema>

export const OASSchemaResponseSchema = v.partial(
  v.object({ message: v.string(), schema: v.any(), status: v.string() }),
)

export type OASSchemaResponseSchema = v.InferOutput<typeof OASSchemaResponseSchema>

export const OAuthClientTokenSchema = v.partial(
  v.object({ code: v.string(), expires: v.pipe(v.number(), v.integer()) }),
)

export type OAuthClientTokenSchema = v.InferOutput<typeof OAuthClientTokenSchema>

export const PaginationStatusSchema = v.partial(
  v.object({
    page_num: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
    page_total: v.pipe(v.number(), v.integer()),
  }),
)

export type PaginationStatusSchema = v.InferOutput<typeof PaginationStatusSchema>

export const PaginatedOAuthClientTokensSchema = v.partial(
  v.object({
    Pagination: PaginationStatusSchema,
    Tokens: v.nullable(v.array(OAuthClientTokenSchema)),
  }),
)

export type PaginatedOAuthClientTokensSchema = v.InferOutput<
  typeof PaginatedOAuthClientTokensSchema
>

export const PolicyPartitionsSchema = v.partial(
  v.object({
    acl: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    complexity: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    per_api: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    quota: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    rate_limit: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
)

export type PolicyPartitionsSchema = v.InferOutput<typeof PolicyPartitionsSchema>

export const PolicySchema = v.partial(
  v.object({
    _id: v.pipe(v.string(), v.metadata({ examples: ['5ead7120575961000181867e'] })),
    access_rights: v.nullable(v.record(v.string(), AccessDefinitionSchema)),
    active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    enable_http_signature_validation: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    graphql_access_rights: v.nullable(v.record(v.string(), GraphAccessDefinitionSchema)),
    hmac_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['5ead7120575961000181867e'] })),
    is_inactive: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    key_expires_in: v.pipe(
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
      v.metadata({ examples: [0] }),
    ),
    last_updated: v.pipe(v.string(), v.metadata({ examples: ['1655965189'] })),
    max_query_depth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
    meta_data: v.nullable(v.record(v.string(), v.any())),
    name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore Policy'] })),
    org_id: v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
    partitions: PolicyPartitionsSchema,
    per: v.pipe(v.number(), v.metadata({ examples: [60] })),
    post_expiry_action: v.pipe(
      v.picklist(['retain', 'delete']),
      v.description(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      v.metadata({ examples: ['delete'] }),
    ),
    post_expiry_grace_period: v.pipe(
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
      v.description(
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
      ),
      v.metadata({ examples: [0] }),
    ),
    quota_max: v.pipe(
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
      v.metadata({ examples: [-1] }),
    ),
    quota_renewal_rate: v.pipe(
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
      v.metadata({ examples: [3600] }),
    ),
    rate: v.pipe(v.number(), v.metadata({ examples: [1000] })),
    smoothing: RateLimitSmoothingSchema,
    tags: v.nullable(v.array(v.string())),
    throttle_interval: v.pipe(v.number(), v.metadata({ examples: [-1] })),
    throttle_retry_limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
  }),
)

export type PolicySchema = v.InferOutput<typeof PolicySchema>

export const PolicyUpdateObjSchema = v.partial(
  v.object({ apply_policies: v.nullable(v.array(v.string())), policy: v.string() }),
)

export type PolicyUpdateObjSchema = v.InferOutput<typeof PolicyUpdateObjSchema>

export const RateLimitSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    per: v.pipe(v.number(), v.integer()),
    rate: v.pipe(v.number(), v.integer()),
  }),
)

export type RateLimitSchema = v.InferOutput<typeof RateLimitSchema>

export const ServerSchema = v.partial(
  v.object({
    authentication: AuthenticationSchema,
    clientCertificates: ClientCertificatesSchema,
    customDomain: DomainSchema,
    detailedActivityLogs: DetailedActivityLogsSchema,
    detailedTracing: DetailedTracingSchema,
    eventHandlers: EventHandlersSchema,
    gatewayTags: GatewayTagsSchema,
    listenPath: ListenPathSchema,
  }),
)

export type ServerSchema = v.InferOutput<typeof ServerSchema>

export const ServiceDiscoveryCacheSchema = v.partial(
  v.object({ enabled: v.boolean(), timeout: v.pipe(v.number(), v.integer()) }),
)

export type ServiceDiscoveryCacheSchema = v.InferOutput<typeof ServiceDiscoveryCacheSchema>

export const ServiceDiscoverySchema = v.partial(
  v.object({
    cache: ServiceDiscoveryCacheSchema,
    cacheTimeout: v.pipe(v.number(), v.integer()),
    dataPath: v.string(),
    enabled: v.boolean(),
    endpointReturnsList: v.boolean(),
    parentDataPath: v.string(),
    portDataPath: v.string(),
    queryEndpoint: v.string(),
    targetPath: v.string(),
    useNestedQuery: v.boolean(),
    useTargetList: v.boolean(),
  }),
)

export type ServiceDiscoverySchema = v.InferOutput<typeof ServiceDiscoverySchema>

export const SessionStateSchema = v.partial(
  v.object({
    access_rights: v.nullable(v.record(v.string(), AccessDefinitionSchema)),
    alias: v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
    allowance: v.pipe(v.number(), v.metadata({ examples: [1000] })),
    apply_policies: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
    ),
    apply_policy_id: v.pipe(
      v.string(),
      v.description(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
    ),
    basic_auth_data: BasicAuthDataSchema,
    certificate: v.string(),
    data_expires: v.pipe(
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
      v.metadata({ examples: [0] }),
    ),
    date_created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
    ),
    enable_detail_recording: v.pipe(
      v.boolean(),
      v.description('deprecated use enable_detailed_recording going forward instead'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    enable_detailed_recording: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    enable_http_signature_validation: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expires: v.pipe(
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
      v.metadata({ examples: [1712895619] }),
    ),
    hmac_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    hmac_string: v.string(),
    id_extractor_deadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    is_inactive: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    jwt_data: JWTDataSchema,
    last_check: v.pipe(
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
      v.metadata({ examples: [0] }),
    ),
    last_updated: v.pipe(v.string(), v.metadata({ examples: ['1710302206'] })),
    max_query_depth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
    meta_data: v.pipe(
      v.nullable(v.record(v.string(), v.any())),
      v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
    ),
    monitor: MonitorSchema,
    oauth_client_id: v.string(),
    oauth_keys: v.nullable(v.record(v.string(), v.string())),
    org_id: v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
    per: v.pipe(v.number(), v.metadata({ examples: [5] })),
    post_expiry_action: v.pipe(
      v.picklist(['retain', 'delete']),
      v.description(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      v.metadata({ examples: ['delete'] }),
    ),
    post_expiry_grace_period: v.pipe(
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
      v.description(
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
      ),
      v.metadata({ examples: [0] }),
    ),
    quota_max: v.pipe(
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
      v.metadata({ examples: [20000] }),
    ),
    quota_remaining: v.pipe(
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
      v.metadata({ examples: [20000] }),
    ),
    quota_renewal_rate: v.pipe(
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
      v.metadata({ examples: [31556952] }),
    ),
    quota_renews: v.pipe(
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
      v.metadata({ examples: [1710302205] }),
    ),
    rate: v.pipe(v.number(), v.metadata({ examples: [1] })),
    rsa_certificate_id: v.string(),
    session_lifetime: v.pipe(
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
      v.metadata({ examples: [0] }),
    ),
    smoothing: RateLimitSmoothingSchema,
    tags: v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
    throttle_interval: v.pipe(v.number(), v.metadata({ examples: [10] })),
    throttle_retry_limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
  }),
)

export type SessionStateSchema = v.InferOutput<typeof SessionStateSchema>

export const TestSchema = v.partial(v.object({ serviceDiscovery: ServiceDiscoverySchema }))

export type TestSchema = v.InferOutput<typeof TestSchema>

export const TraceHttpRequestSchema = v.partial(
  v.object({
    body: v.string(),
    headers: HttpHeaderSchema,
    method: v.pipe(v.string(), v.metadata({ examples: ['GET'] })),
    path: v.pipe(v.string(), v.metadata({ examples: ['/keyless-test/'] })),
  }),
)

export type TraceHttpRequestSchema = v.InferOutput<typeof TraceHttpRequestSchema>

export const UpstreamSchema = v.partial(
  v.object({
    certificatePinning: CertificatePinningSchema,
    mutualTLS: MutualTLSSchema,
    rateLimit: RateLimitSchema,
    serviceDiscovery: ServiceDiscoverySchema,
    test: TestSchema,
    url: v.string(),
  }),
)

export type UpstreamSchema = v.InferOutput<typeof UpstreamSchema>

export const XTykAPIGatewaySchema = v.partial(
  v.object({
    info: InfoSchema,
    middleware: MiddlewareSchema,
    server: ServerSchema,
    upstream: UpstreamSchema,
  }),
)

export type XTykAPIGatewaySchema = v.InferOutput<typeof XTykAPIGatewaySchema>

export const TykVendorExtensionSchema = v.partial(
  v.object({ 'x-tyk-api-gateway': XTykAPIGatewaySchema }),
)

export type TykVendorExtensionSchema = v.InferOutput<typeof TykVendorExtensionSchema>

export const TraceRequestSchema = v.union([v.any(), v.any()])

export type TraceRequestSchema = v.InferOutput<typeof TraceRequestSchema>

export const TraceResponseSchema = v.partial(
  v.object({
    logs: v.pipe(
      v.string(),
      v.metadata({
        examples: ['{"level":"warning","msg":"Legacy path detected! Upgrade to extended....'],
      }),
    ),
    message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    response: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
        ],
      }),
    ),
  }),
)

export type TraceResponseSchema = v.InferOutput<typeof TraceResponseSchema>

export const VersionMetaSchema = v.partial(
  v.object({
    expirationDate: v.pipe(v.string(), v.metadata({ examples: ['2026-03-26 09:00'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['keyless'] })),
    internal: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    isDefaultVersion: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Tyk Test Keyless API'] })),
    versionName: v.pipe(v.string(), v.metadata({ examples: ['v2'] })),
  }),
)

export type VersionMetaSchema = v.InferOutput<typeof VersionMetaSchema>

export const VersionMetasSchema = v.partial(
  v.object({
    apis: v.nullable(v.array(VersionMetaSchema)),
    status: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
  }),
)

export type VersionMetasSchema = v.InferOutput<typeof VersionMetasSchema>
