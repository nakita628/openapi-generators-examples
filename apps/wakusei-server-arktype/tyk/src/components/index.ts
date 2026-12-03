import { type } from 'arktype'

export const CertsCertificateBasicsSchema = type({
  'dns_names?': 'string[] | null',
  'has_private?': 'boolean',
  'id?': 'string',
  'is_ca?': 'boolean',
  'issuer_cn?': 'string',
  'not_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'not_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'subject_cn?': 'string',
})

export type CertsCertificateBasicsSchema = typeof CertsCertificateBasicsSchema.infer

export const APIAllCertificateBasicsSchema = type({
  'certs?': type(type(CertsCertificateBasicsSchema).array()).or('null'),
})

export type APIAllCertificateBasicsSchema = typeof APIAllCertificateBasicsSchema.infer

export const APIAllCertificatesSchema = type({ 'certs?': 'string[] | null' })

export type APIAllCertificatesSchema = typeof APIAllCertificatesSchema.infer

export const APICertificateStatusMessageSchema = type({
  'id?': 'string',
  'message?': 'string',
  'status?': 'string',
})

export type APICertificateStatusMessageSchema = typeof APICertificateStatusMessageSchema.infer

export const CORSConfigSchema = type({
  'allow_credentials?': 'boolean',
  'allowed_headers?': 'string[] | null',
  'allowed_methods?': 'string[] | null',
  'allowed_origins?': 'string[] | null',
  'debug?': 'boolean',
  'enable?': 'boolean',
  'exposed_headers?': 'string[] | null',
  'max_age?': 'number.integer',
  'options_passthrough?': 'boolean',
})

export type CORSConfigSchema = typeof CORSConfigSchema.infer

export const AnalyticsPluginConfigSchema = type({
  'enable?': 'boolean',
  'func_name?': 'string',
  'plugin_path?': 'string',
})

export type AnalyticsPluginConfigSchema = typeof AnalyticsPluginConfigSchema.infer

export const SignatureConfigSchema = type({
  'algorithm?': 'string',
  'allowed_clock_skew?': 'number.integer',
  'error_code?': 'number.integer',
  'error_message?': 'string',
  'header?': 'string',
  'param_name?': 'string',
  'secret?': 'string',
  'use_param?': 'boolean',
})

export type SignatureConfigSchema = typeof SignatureConfigSchema.infer

export const AuthConfigSchema = type({
  'auth_header_name?': 'string',
  'cookie_name?': 'string',
  'disable_header?': 'boolean',
  'name?': 'string',
  'param_name?': 'string',
  'signature?': SignatureConfigSchema,
  'use_certificate?': 'boolean',
  'use_cookie?': 'boolean',
  'use_param?': 'boolean',
  'validate_signature?': 'boolean',
})

export type AuthConfigSchema = typeof AuthConfigSchema.infer

export const AuthProviderMetaSchema = type({
  'meta?': type(type({ '[string]': 'unknown' })).or('null'),
  'name?': 'string',
  'storage_engine?': 'string',
})

export type AuthProviderMetaSchema = typeof AuthProviderMetaSchema.infer

export const CacheOptionsSchema = type({
  'cache_all_safe_requests?': 'boolean',
  'cache_by_headers?': 'string[] | null',
  'cache_control_ttl_header?': 'string',
  'cache_response_codes?': 'number.integer[] | null',
  'cache_timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'enable_cache?': 'boolean',
  'enable_upstream_cache_control?': 'boolean',
})

export type CacheOptionsSchema = typeof CacheOptionsSchema.infer

export const MiddlewareDefinitionSchema = type({
  'disabled?': 'boolean',
  'name?': 'string',
  'path?': 'string',
  'raw_body_only?': 'boolean',
  'require_session?': 'boolean',
})

export type MiddlewareDefinitionSchema = typeof MiddlewareDefinitionSchema.infer

export const MiddlewareIdExtractorSchema = type({
  'disabled?': 'boolean',
  'extract_from?': 'string',
  'extract_with?': 'string',
  'extractor_config?': type(type({ '[string]': 'unknown' })).or('null'),
})

export type MiddlewareIdExtractorSchema = typeof MiddlewareIdExtractorSchema.infer

export const MiddlewareSectionSchema = type({
  'auth_check?': MiddlewareDefinitionSchema,
  'driver?': 'string',
  'id_extractor?': MiddlewareIdExtractorSchema,
  'post?': type(type(MiddlewareDefinitionSchema).array()).or('null'),
  'post_key_auth?': type(type(MiddlewareDefinitionSchema).array()).or('null'),
  'pre?': type(type(MiddlewareDefinitionSchema).array()).or('null'),
  'response?': type(type(MiddlewareDefinitionSchema).array()).or('null'),
})

export type MiddlewareSectionSchema = typeof MiddlewareSectionSchema.infer

export const VersionDefinitionSchema = type({
  'default?': 'string',
  'enabled?': 'boolean',
  'fallback_to_default?': 'boolean',
  'key?': 'string',
  'location?': 'string',
  'name?': 'string',
  'strip_path?': 'boolean',
  'strip_versioning_data?': 'boolean',
  'url_versioning_pattern?': 'string',
  'versions?': type(type({ '[string]': 'string' })).or('null'),
})

export type VersionDefinitionSchema = typeof VersionDefinitionSchema.infer

export const EventHandlerTriggerConfigSchema = type({
  'handler_meta?': type(type({ '[string]': 'unknown' })).or('null'),
  'handler_name?': 'string',
})

export type EventHandlerTriggerConfigSchema = typeof EventHandlerTriggerConfigSchema.infer

export const EventHandlerMetaConfigSchema = type({
  'events?': type(type({ '[string]': type(EventHandlerTriggerConfigSchema).array() })).or('null'),
})

export type EventHandlerMetaConfigSchema = typeof EventHandlerMetaConfigSchema.infer

export const IntrospectionCacheSchema = type({
  'enabled?': 'boolean',
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type IntrospectionCacheSchema = typeof IntrospectionCacheSchema.infer

export const IntrospectionSchema = type({
  'cache?': IntrospectionCacheSchema,
  'client_id?': 'string',
  'client_secret?': 'string',
  'enabled?': 'boolean',
  'identity_base_field?': 'string',
  'url?': 'string',
})

export type IntrospectionSchema = typeof IntrospectionSchema.infer

export const JWTValidationSchema = type({
  'enabled?': 'boolean',
  'expires_at_validation_skew?': 'number.integer >= 0',
  'identity_base_field?': 'string',
  'issued_at_validation_skew?': 'number.integer >= 0',
  'not_before_validation_skew?': 'number.integer >= 0',
  'signing_method?': 'string',
  'source?': 'string',
})

export type JWTValidationSchema = typeof JWTValidationSchema.infer

export const ProviderSchema = type({
  'introspection?': IntrospectionSchema,
  'jwt?': JWTValidationSchema,
})

export type ProviderSchema = typeof ProviderSchema.infer

export const ExternalOAuthSchema = type({
  'enabled?': 'boolean',
  'providers?': type(type(ProviderSchema).array()).or('null'),
})

export type ExternalOAuthSchema = typeof ExternalOAuthSchema.infer

export const GlobalRateLimitSchema = type({
  'disabled?': 'boolean',
  'per?': 'number',
  'rate?': 'number',
})

export type GlobalRateLimitSchema = typeof GlobalRateLimitSchema.infer

export const GraphQLTypeFieldsSchema = type({ 'fields?': 'string[] | null', 'type?': 'string' })

export type GraphQLTypeFieldsSchema = typeof GraphQLTypeFieldsSchema.infer

export const GraphQLEngineDataSourceSchema = type({
  'config?': 'unknown',
  'internal?': 'boolean',
  'kind?': 'string',
  'name?': 'string',
  'root_fields?': type(type(GraphQLTypeFieldsSchema).array()).or('null'),
})

export type GraphQLEngineDataSourceSchema = typeof GraphQLEngineDataSourceSchema.infer

export const GraphQLFieldConfigSchema = type({
  'disable_default_mapping?': 'boolean',
  'field_name?': 'string',
  'path?': 'string[] | null',
  'type_name?': 'string',
})

export type GraphQLFieldConfigSchema = typeof GraphQLFieldConfigSchema.infer

export const UDGGlobalHeaderSchema = type({ 'key?': 'string', 'value?': 'string' })

export type UDGGlobalHeaderSchema = typeof UDGGlobalHeaderSchema.infer

export const GraphQLEngineConfigSchema = type({
  'data_sources?': type(type(GraphQLEngineDataSourceSchema).array()).or('null'),
  'field_configs?': type(type(GraphQLFieldConfigSchema).array()).or('null'),
  'global_headers?': type(type(UDGGlobalHeaderSchema).array()).or('null'),
})

export type GraphQLEngineConfigSchema = typeof GraphQLEngineConfigSchema.infer

export const GraphQLIntrospectionConfigSchema = type({ 'disabled?': 'boolean' })

export type GraphQLIntrospectionConfigSchema = typeof GraphQLIntrospectionConfigSchema.infer

export const GraphQLPlaygroundSchema = type({ 'enabled?': 'boolean', 'path?': 'string' })

export type GraphQLPlaygroundSchema = typeof GraphQLPlaygroundSchema.infer

export const GraphQLProxyFeaturesConfigSchema = type({ 'use_immutable_headers?': 'boolean' })

export type GraphQLProxyFeaturesConfigSchema = typeof GraphQLProxyFeaturesConfigSchema.infer

export const RequestHeadersRewriteConfigSchema = type({ 'remove?': 'boolean', 'value?': 'string' })

export type RequestHeadersRewriteConfigSchema = typeof RequestHeadersRewriteConfigSchema.infer

export const GraphQLResponseExtensionsSchema = type({ 'on_error_forwarding?': 'boolean' })

export type GraphQLResponseExtensionsSchema = typeof GraphQLResponseExtensionsSchema.infer

export const GraphQLProxyConfigSchema = type({
  'auth_headers?': type(type({ '[string]': 'string' })).or('null'),
  'features?': GraphQLProxyFeaturesConfigSchema,
  'request_headers?': type(type({ '[string]': 'string' })).or('null'),
  'request_headers_rewrite?': type(type({ '[string]': RequestHeadersRewriteConfigSchema })).or(
    'null',
  ),
  'subscription_type?': 'string',
  'use_response_extensions?': GraphQLResponseExtensionsSchema,
})

export type GraphQLProxyConfigSchema = typeof GraphQLProxyConfigSchema.infer

export const GraphQLSubgraphConfigSchema = type({ 'sdl?': 'string' })

export type GraphQLSubgraphConfigSchema = typeof GraphQLSubgraphConfigSchema.infer

export const GraphQLSubgraphEntitySchema = type({
  'api_id?': 'string',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'name?': 'string',
  'sdl?': 'string',
  'subscription_type?': 'string',
  'url?': 'string',
})

export type GraphQLSubgraphEntitySchema = typeof GraphQLSubgraphEntitySchema.infer

export const GraphQLSupergraphConfigSchema = type({
  'disable_query_batching?': 'boolean',
  'global_headers?': type(type({ '[string]': 'string' })).or('null'),
  'merged_sdl?': 'string',
  'subgraphs?': type(type(GraphQLSubgraphEntitySchema).array()).or('null'),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type GraphQLSupergraphConfigSchema = typeof GraphQLSupergraphConfigSchema.infer

export const DatasourceSourceConfigSchema = type({
  'data_source_config?': 'unknown',
  'kind?': 'string',
})

export type DatasourceSourceConfigSchema = typeof DatasourceSourceConfigSchema.infer

export const DatasourceMappingConfigurationSchema = type({
  'disabled?': 'boolean',
  'path?': 'string',
})

export type DatasourceMappingConfigurationSchema = typeof DatasourceMappingConfigurationSchema.infer

export const DatasourceTypeFieldConfigurationSchema = type({
  'data_source?': DatasourceSourceConfigSchema,
  'field_name?': 'string',
  'mapping?': DatasourceMappingConfigurationSchema,
  'type_name?': 'string',
})

export type DatasourceTypeFieldConfigurationSchema =
  typeof DatasourceTypeFieldConfigurationSchema.infer

export const GraphQLConfigSchema = type({
  'enabled?': 'boolean',
  'engine?': GraphQLEngineConfigSchema,
  'execution_mode?': "'proxyOnly' | 'executionEngine' | 'subgraph' | 'supergraph' | ''",
  'introspection?': GraphQLIntrospectionConfigSchema,
  'last_schema_update?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'playground?': GraphQLPlaygroundSchema,
  'proxy?': GraphQLProxyConfigSchema,
  'schema?': 'string',
  'subgraph?': GraphQLSubgraphConfigSchema,
  'supergraph?': GraphQLSupergraphConfigSchema,
  'type_field_configurations?': type(type(DatasourceTypeFieldConfigurationSchema).array()).or(
    'null',
  ),
  'version?': "'1' | '2' | ''",
})

export type GraphQLConfigSchema = typeof GraphQLConfigSchema.infer

export const NotificationsManagerSchema = type({
  'oauth_on_keychange_url?': 'string',
  'shared_secret?': 'string',
})

export type NotificationsManagerSchema = typeof NotificationsManagerSchema.infer

export const OIDProviderConfigSchema = type({
  'client_ids?': type(type({ '[string]': 'string' })).or('null'),
  'issuer?': 'string',
})

export type OIDProviderConfigSchema = typeof OIDProviderConfigSchema.infer

export const OpenIDOptionsSchema = type({
  'providers?': type(type(OIDProviderConfigSchema).array()).or('null'),
  'segregate_by_client?': 'boolean',
})

export type OpenIDOptionsSchema = typeof OpenIDOptionsSchema.infer

export const ServiceDiscoveryConfigurationSchema = type({
  'cache_disabled?': 'boolean',
  'cache_timeout?': 'number.integer',
  'data_path?': 'string',
  'endpoint_returns_list?': 'boolean',
  'parent_data_path?': 'string',
  'port_data_path?': 'string',
  'query_endpoint?': 'string',
  'target_path?': 'string',
  'use_discovery_service?': 'boolean',
  'use_nested_query?': 'boolean',
  'use_target_list?': 'boolean',
})

export type ServiceDiscoveryConfigurationSchema = typeof ServiceDiscoveryConfigurationSchema.infer

export const ProxyConfigSchema = type({
  'check_host_against_uptime_tests?': 'boolean',
  'disable_strip_slash?': 'boolean',
  'enable_load_balancing?': 'boolean',
  'listen_path?': 'string',
  'preserve_host_header?': 'boolean',
  'service_discovery?': ServiceDiscoveryConfigurationSchema,
  'strip_listen_path?': 'boolean',
  'target_list?': 'string[] | null',
  'target_url?': 'string',
  'transport?': type({
    'proxy_url?': 'string',
    'ssl_ciphers?': 'string[] | null',
    'ssl_force_common_name_check?': 'boolean',
    'ssl_insecure_skip_verify?': 'boolean',
    'ssl_max_version?': 'number.integer >= 0',
    'ssl_min_version?': 'number.integer >= 0',
  }),
})

export type ProxyConfigSchema = typeof ProxyConfigSchema.infer

export const RequestSigningMetaSchema = type({
  'algorithm?': 'string',
  'certificate_id?': 'string',
  'header_list?': 'string[] | null',
  'is_enabled?': 'boolean',
  'key_id?': 'string',
  'secret?': 'string',
  'signature_header?': 'string',
})

export type RequestSigningMetaSchema = typeof RequestSigningMetaSchema.infer

export const ResponseProcessorSchema = type({ 'name?': 'string', 'options?': 'unknown' })

export type ResponseProcessorSchema = typeof ResponseProcessorSchema.infer

export const ScopeClaimSchema = type({
  'scope_claim_name?': 'string',
  'scope_to_policy?': type({ '[string]': 'string' }),
})

export type ScopeClaimSchema = typeof ScopeClaimSchema.infer

export const ScopesSchema = type({ 'jwt?': ScopeClaimSchema, 'oidc?': ScopeClaimSchema })

export type ScopesSchema = typeof ScopesSchema.infer

export const SessionProviderMetaSchema = type({
  'meta?': type(type({ '[string]': 'unknown' })).or('null'),
  'name?': 'string',
  'storage_engine?': 'string',
})

export type SessionProviderMetaSchema = typeof SessionProviderMetaSchema.infer

export const CheckCommandSchema = type({ 'message?': 'string', 'name?': 'string' })

export type CheckCommandSchema = typeof CheckCommandSchema.infer

export const HostCheckObjectSchema = type({
  'body?': 'string',
  'commands?': type(type(CheckCommandSchema).array()).or('null'),
  'enable_proxy_protocol?': 'boolean',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'method?': 'string',
  'protocol?': 'string',
  'timeout?': 'number.integer',
  'url?': 'string',
})

export type HostCheckObjectSchema = typeof HostCheckObjectSchema.infer

export const UptimeTestsConfigSchema = type({
  'expire_utime_after?': 'number.integer',
  'recheck_wait?': 'number.integer',
  'service_discovery?': ServiceDiscoveryConfigurationSchema,
})

export type UptimeTestsConfigSchema = typeof UptimeTestsConfigSchema.infer

export const UptimeTestsSchema = type({
  'check_list?': type(type(HostCheckObjectSchema).array()).or('null'),
  'config?': UptimeTestsConfigSchema,
})

export type UptimeTestsSchema = typeof UptimeTestsSchema.infer

export const CacheMetaSchema = type({
  'cache_key_regex?': 'string',
  'cache_response_codes?': 'number.integer[] | null',
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CacheMetaSchema = typeof CacheMetaSchema.infer

export const EndpointMethodMetaSchema = type({
  'action?': "'no_action' | 'reply'",
  'code?': 'number.integer',
  'data?': 'string',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
})

export type EndpointMethodMetaSchema = typeof EndpointMethodMetaSchema.infer

export const EndPointMetaSchema = type({
  'disabled?': 'boolean',
  'ignore_case?': 'boolean',
  'method?': 'string',
  'method_actions?': type({ '[string]': EndpointMethodMetaSchema }),
  'path?': 'string',
})

export type EndPointMetaSchema = typeof EndPointMetaSchema.infer

export const CircuitBreakerMetaSchema = type({
  'disable_half_open_state?': 'boolean',
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'return_to_service_after?': 'number.integer',
  'samples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'threshold_percent?': 'number',
})

export type CircuitBreakerMetaSchema = typeof CircuitBreakerMetaSchema.infer

export const TrackEndpointMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
})

export type TrackEndpointMetaSchema = typeof TrackEndpointMetaSchema.infer

export const GoPluginMetaSchema = type({
  'disabled?': 'boolean',
  'func_name?': 'string',
  'method?': 'string',
  'path?': 'string',
  'plugin_path?': 'string',
})

export type GoPluginMetaSchema = typeof GoPluginMetaSchema.infer

export const HardTimeoutMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'timeout?': 'number.integer',
})

export type HardTimeoutMetaSchema = typeof HardTimeoutMetaSchema.infer

export const InternalMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
})

export type InternalMetaSchema = typeof InternalMetaSchema.infer

export const MethodTransformMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'to_method?': 'string',
})

export type MethodTransformMetaSchema = typeof MethodTransformMetaSchema.infer

export const MockResponseMetaSchema = type({
  'body?': 'string',
  'code?': 'number.integer',
  'disabled?': 'boolean',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'ignore_case?': 'boolean',
  'method?': 'string',
  'path?': 'string',
})

export type MockResponseMetaSchema = typeof MockResponseMetaSchema.infer

export const PersistGraphQLMetaSchema = type({
  'method?': 'string',
  'operation?': 'string',
  'path?': 'string',
  'variables?': type(type({ '[string]': 'unknown' })).or('null'),
})

export type PersistGraphQLMetaSchema = typeof PersistGraphQLMetaSchema.infer

export const RateLimitMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'per?': 'number',
  'rate?': 'number',
})

export type RateLimitMetaSchema = typeof RateLimitMetaSchema.infer

export const RequestSizeMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'size_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RequestSizeMetaSchema = typeof RequestSizeMetaSchema.infer

export const TemplateDataSchema = type({
  'enable_session?': 'boolean',
  'input_type?': "'json' | 'xml'",
  'template_mode?': "'blob' | 'file'",
  'template_source?': 'string',
})

export type TemplateDataSchema = typeof TemplateDataSchema.infer

export const TemplateMetaSchema = type({
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
  'template_data?': TemplateDataSchema,
})

export type TemplateMetaSchema = typeof TemplateMetaSchema.infer

export const HeaderInjectionMetaSchema = type({
  'act_on?': 'boolean',
  'add_headers?': type(type({ '[string]': 'string' })).or('null'),
  'delete_headers?': 'string[] | null',
  'disabled?': 'boolean',
  'method?': 'string',
  'path?': 'string',
})

export type HeaderInjectionMetaSchema = typeof HeaderInjectionMetaSchema.infer

export const TransformJQMetaSchema = type({
  'filter?': 'string',
  'method?': 'string',
  'path?': 'string',
})

export type TransformJQMetaSchema = typeof TransformJQMetaSchema.infer

export const StringRegexMapSchema = type({ 'match_rx?': 'string', 'reverse?': 'boolean' })

export type StringRegexMapSchema = typeof StringRegexMapSchema.infer

export const RoutingTriggerOptionsSchema = type({
  'header_matches?': type(type({ '[string]': StringRegexMapSchema })).or('null'),
  'path_part_matches?': type(type({ '[string]': StringRegexMapSchema })).or('null'),
  'payload_matches?': StringRegexMapSchema,
  'query_val_matches?': type(type({ '[string]': StringRegexMapSchema })).or('null'),
  'request_context_matches?': type(type({ '[string]': StringRegexMapSchema })).or('null'),
  'session_meta_matches?': type(type({ '[string]': StringRegexMapSchema })).or('null'),
})

export type RoutingTriggerOptionsSchema = typeof RoutingTriggerOptionsSchema.infer

export const RoutingTriggerSchema = type({
  'on?': "'all' | 'any'",
  'options?': RoutingTriggerOptionsSchema,
  'rewrite_to?': 'string',
})

export type RoutingTriggerSchema = typeof RoutingTriggerSchema.infer

export const URLRewriteMetaSchema = type({
  'disabled?': 'boolean',
  'match_pattern?': 'string',
  'method?': 'string',
  'path?': 'string',
  'rewrite_to?': 'string',
  'triggers?': type(type(RoutingTriggerSchema).array()).or('null'),
})

export type URLRewriteMetaSchema = typeof URLRewriteMetaSchema.infer

export const ValidatePathMetaSchema = type({
  'disabled?': 'boolean',
  'error_response_code?': 'number.integer',
  'method?': 'string',
  'path?': 'string',
  'schema?': type(type({ '[string]': 'unknown' })).or('null'),
  'schema_b64?': 'string',
})

export type ValidatePathMetaSchema = typeof ValidatePathMetaSchema.infer

export const ValidateRequestMetaSchema = type({
  'enabled?': 'boolean',
  'error_response_code?': 'number.integer',
  'method?': 'string',
  'path?': 'string',
})

export type ValidateRequestMetaSchema = typeof ValidateRequestMetaSchema.infer

export const VirtualMetaSchema = type({
  'disabled?': 'boolean',
  'function_source_type?': "'blob' | 'file'",
  'function_source_uri?': 'string',
  'method?': 'string',
  'path?': 'string',
  'proxy_on_error?': 'boolean',
  'response_function_name?': 'string',
  'use_session?': 'boolean',
})

export type VirtualMetaSchema = typeof VirtualMetaSchema.infer

export const ExtendedPathsSetSchema = type({
  'advance_cache_config?': type(CacheMetaSchema).array(),
  'black_list?': type(EndPointMetaSchema).array(),
  'cache?': 'string[]',
  'circuit_breakers?': type(CircuitBreakerMetaSchema).array(),
  'do_not_track_endpoints?': type(TrackEndpointMetaSchema).array(),
  'go_plugin?': type(GoPluginMetaSchema).array(),
  'hard_timeouts?': type(HardTimeoutMetaSchema).array(),
  'ignored?': type(EndPointMetaSchema).array(),
  'internal?': type(InternalMetaSchema).array(),
  'method_transforms?': type(MethodTransformMetaSchema).array(),
  'mock_response?': type(MockResponseMetaSchema).array(),
  'persist_graphql?': type(type(PersistGraphQLMetaSchema).array()).or('null'),
  'rate_limit?': type(type(RateLimitMetaSchema).array()).or('null'),
  'size_limits?': type(RequestSizeMetaSchema).array(),
  'track_endpoints?': type(TrackEndpointMetaSchema).array(),
  'transform?': type(TemplateMetaSchema).array(),
  'transform_headers?': type(HeaderInjectionMetaSchema).array(),
  'transform_jq?': type(TransformJQMetaSchema).array(),
  'transform_jq_response?': type(TransformJQMetaSchema).array(),
  'transform_response?': type(TemplateMetaSchema).array(),
  'transform_response_headers?': type(HeaderInjectionMetaSchema).array(),
  'url_rewrites?': type(URLRewriteMetaSchema).array(),
  'validate_json?': type(ValidatePathMetaSchema).array(),
  'validate_request?': type(ValidateRequestMetaSchema).array(),
  'virtual?': type(VirtualMetaSchema).array(),
  'white_list?': type(EndPointMetaSchema).array(),
})

export type ExtendedPathsSetSchema = typeof ExtendedPathsSetSchema.infer

export const VersionInfoSchema = type({
  'expires?': 'string',
  'extended_paths?': ExtendedPathsSetSchema,
  'global_headers?': type(type({ '[string]': 'string' })).or('null'),
  'global_headers_disabled?': 'boolean',
  'global_headers_remove?': 'string[] | null',
  'global_response_headers?': type(type({ '[string]': 'string' })).or('null'),
  'global_response_headers_disabled?': 'boolean',
  'global_response_headers_remove?': 'string[] | null',
  'global_size_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ignore_endpoint_case?': 'boolean',
  'name?': 'string',
  'override_target?': 'string',
  'paths?': type({
    'black_list?': 'string[] | null',
    'ignored?': 'string[] | null',
    'white_list?': 'string[] | null',
  }),
  'use_extended_paths?': 'boolean',
})

export type VersionInfoSchema = typeof VersionInfoSchema.infer

export const VersionDataSchema = type({
  'default_version?': 'string',
  'not_versioned?': 'boolean',
  'versions?': type(type({ '[string]': VersionInfoSchema })).or('null'),
})

export type VersionDataSchema = typeof VersionDataSchema.infer

export const ErrorMatcherSchema = type({
  'body_field?': 'string',
  'body_value?': 'string',
  'flag?': 'string',
  'message_pattern?': 'string',
})

export type ErrorMatcherSchema = typeof ErrorMatcherSchema.infer

export const ErrorResponseSchema = type({
  'body?': 'string',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'message?': 'string',
  'status_code?': 'number.integer',
  'template?': 'string',
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ErrorOverrideSchema = type({
  'match?': ErrorMatcherSchema,
  'response?': ErrorResponseSchema,
})

export type ErrorOverrideSchema = typeof ErrorOverrideSchema.infer

export const APIDefinitionSchema = type({
  'CORS?': CORSConfigSchema,
  'active?': 'boolean',
  'allowed_ips?': 'string[] | null',
  'analytics_plugin?': AnalyticsPluginConfigSchema,
  'api_id?': 'string',
  'auth?': AuthConfigSchema,
  'auth_configs?': type(type({ '[string]': AuthConfigSchema })).or('null'),
  'auth_provider?': AuthProviderMetaSchema,
  'base_identity_provided_by?': 'string',
  'basic_auth?': type({
    'body_password_regexp?': 'string',
    'body_user_regexp?': 'string',
    'cache_ttl?': 'number.integer',
    'disable_caching?': 'boolean',
    'extract_from_body?': 'boolean',
  }),
  'blacklisted_ips?': 'string[] | null',
  'cache_options?': CacheOptionsSchema,
  'certificate_pinning_disabled?': 'boolean',
  'certificates?': 'string[] | null',
  'client_certificates?': 'string[] | null',
  'config_data?': type(type({ '[string]': 'unknown' })).or('null'),
  'config_data_disabled?': 'boolean',
  'custom_middleware?': MiddlewareSectionSchema,
  'custom_middleware_bundle?': 'string',
  'custom_middleware_bundle_disabled?': 'boolean',
  'custom_plugin_auth_enabled?': 'boolean',
  'definition?': VersionDefinitionSchema,
  'detailed_tracing?': 'boolean',
  'disable_quota?': 'boolean',
  'disable_rate_limit?': 'boolean',
  'do_not_track?': 'boolean',
  'domain?': 'string',
  'domain_disabled?': 'boolean',
  'dont_set_quota_on_create?': 'boolean',
  'enable_batch_request_support?': 'boolean',
  'enable_context_vars?': 'boolean',
  'enable_coprocess_auth?': 'boolean',
  'enable_detailed_recording?': 'boolean',
  'enable_ip_blacklisting?': 'boolean',
  'enable_ip_whitelisting?': 'boolean',
  'enable_jwt?': 'boolean',
  'enable_proxy_protocol?': 'boolean',
  'enable_signature_checking?': 'boolean',
  'event_handlers?': EventHandlerMetaConfigSchema,
  'expiration?': 'string',
  'expire_analytics_after?': 'number.integer',
  'external_oauth?': ExternalOAuthSchema,
  'global_rate_limit?': GlobalRateLimitSchema,
  'graphql?': GraphQLConfigSchema,
  'hmac_allowed_algorithms?': 'string[] | null',
  'hmac_allowed_clock_skew?': 'number',
  'id?': 'string',
  'idp_client_id_mapping_disabled?': 'boolean',
  'internal?': 'boolean',
  'is_oas?': 'boolean',
  'jwt_client_base_field?': 'string',
  'jwt_default_policies?': 'string[] | null',
  'jwt_expires_at_validation_skew?': 'number.integer >= 0',
  'jwt_identity_base_field?': 'string',
  'jwt_issued_at_validation_skew?': 'number.integer >= 0',
  'jwt_not_before_validation_skew?': 'number.integer >= 0',
  'jwt_policy_field_name?': 'string',
  'jwt_scope_claim_name?': 'string',
  'jwt_scope_to_policy_mapping?': type(type({ '[string]': 'string' })).or('null'),
  'jwt_signing_method?': 'string',
  'jwt_skip_kid?': 'boolean',
  'jwt_source?': 'string',
  'listen_port?': 'number.integer',
  'name?': 'string',
  'notifications?': NotificationsManagerSchema,
  'oauth_meta?': type({
    'allowed_access_types?': 'string[] | null',
    'allowed_authorize_types?': 'string[] | null',
    'auth_login_redirect?': 'string',
  }),
  'openid_options?': OpenIDOptionsSchema,
  'org_id?': 'string',
  'pinned_public_keys?': type(type({ '[string]': 'string' })).or('null'),
  'protocol?': 'string',
  'proxy?': ProxyConfigSchema,
  'request_signing?': RequestSigningMetaSchema,
  'response_processors?': type(type(ResponseProcessorSchema).array()).or('null'),
  'scopes?': ScopesSchema,
  'session_lifetime?': 'number.integer',
  'session_lifetime_respects_key_expiration?': 'boolean',
  'session_provider?': SessionProviderMetaSchema,
  'slug?': 'string',
  'strip_auth_data?': 'boolean',
  'tag_headers?': 'string[] | null',
  'tags?': 'string[] | null',
  'tags_disabled?': 'boolean',
  'upstream_certificates?': type(type({ '[string]': 'string' })).or('null'),
  'upstream_certificates_disabled?': 'boolean',
  'uptime_tests?': UptimeTestsSchema,
  'use_basic_auth?': 'boolean',
  'use_go_plugin_auth?': 'boolean',
  'use_keyless?': 'boolean',
  'use_mutual_tls_auth?': 'boolean',
  'use_oauth2?': 'boolean',
  'use_openid?': 'boolean',
  'use_standard_auth?': 'boolean',
  'version_data?': VersionDataSchema,
  'error_overrides?': type(type({ '[string]': type(ErrorOverrideSchema).array() })).or('null'),
  'error_overrides_disabled?': 'boolean',
})

export type APIDefinitionSchema = typeof APIDefinitionSchema.infer

export const RateLimitSmoothingSchema = type(
  type({
    'delay?': 'number.integer',
    'enabled?': 'boolean',
    'step?': 'number.integer',
    'threshold?': 'number.integer',
    'trigger?': 'number',
  }),
).or('null')

export type RateLimitSmoothingSchema = typeof RateLimitSmoothingSchema.infer

export const APILimitSchema = type({
  'max_query_depth?': 'number.integer',
  'per?': 'number',
  'quota_max?': 'number.integer',
  'quota_remaining?': 'number.integer',
  'quota_renewal_rate?': 'number.integer',
  'quota_renews?': 'number.integer',
  'rate?': 'number',
  'smoothing?': RateLimitSmoothingSchema,
  'throttle_interval?': 'number',
  'throttle_retry_limit?': 'number.integer',
})

export type APILimitSchema = typeof APILimitSchema.infer

export const GraphqlTypeSchema = type({ 'fields?': 'string[] | null', 'name?': 'string' })

export type GraphqlTypeSchema = typeof GraphqlTypeSchema.infer

export const BodyFieldMatchSchema = type({
  'match_rx?': type('string').describe(
    "The regular expression the field's values are matched against. Empty places no constraint on the value.",
  ),
  'path?': type('string').describe('The field\'s path in gjson syntax, e.g. "customer.id".'),
  'reverse?': type('boolean').describe(
    'Inverts the rule. With an empty match_rx, the field must be absent.',
  ),
}).describe('A rule applied to one field of a JSON request body.')

export type BodyFieldMatchSchema = typeof BodyFieldMatchSchema.infer

export const AccessConditionOptionsSchema = type({
  'body_field_matches?': type(type(BodyFieldMatchSchema).array())
    .or('null')
    .describe(
      'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
    ),
  'header_matches?': type(type({ '[string]': StringRegexMapSchema }))
    .or('null')
    .describe('Matches on request headers, keyed by header name.'),
  'path_part_matches?': type(type({ '[string]': StringRegexMapSchema }))
    .or('null')
    .describe('Matches on segments of the request path, keyed by rule name.'),
  'payload_matches?': StringRegexMapSchema,
  'query_val_matches?': type(type({ '[string]': StringRegexMapSchema }))
    .or('null')
    .describe('Matches on query string parameters, keyed by parameter name.'),
  'request_context_matches?': type(type({ '[string]': StringRegexMapSchema }))
    .or('null')
    .describe('Matches on values set on the request by earlier middleware, keyed by name.'),
  'session_meta_matches?': type(type({ '[string]': StringRegexMapSchema }))
    .or('null')
    .describe("Matches on the session's metadata, keyed by metadata key."),
}).describe(
  'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
)

export type AccessConditionOptionsSchema = typeof AccessConditionOptionsSchema.infer

export const AccessConditionSchema = type({
  'on?': type("'all' | 'any' | ''").describe(
    'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
  ),
  'options?': AccessConditionOptionsSchema,
}).describe(
  'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
)

export type AccessConditionSchema = typeof AccessConditionSchema.infer

export const AccessSpecSchema = type({
  'conditions?': type(type(AccessConditionSchema).array())
    .or('null')
    .describe(
      'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
    ),
  'methods?': 'string[] | null',
  'url?': 'string',
})

export type AccessSpecSchema = typeof AccessSpecSchema.infer

export const RateLimitType2Schema = type({
  'per?': 'number',
  'rate?': 'number',
  'smoothing?': RateLimitSmoothingSchema,
})

export type RateLimitType2Schema = typeof RateLimitType2Schema.infer

export const EndpointMethodSchema = type({ 'limit?': RateLimitType2Schema, 'name?': 'string' })

export type EndpointMethodSchema = typeof EndpointMethodSchema.infer

export const EndpointMethodsSchema = type(EndpointMethodSchema).array()

export type EndpointMethodsSchema = typeof EndpointMethodsSchema.infer

export const EndpointSchema = type({ 'methods?': EndpointMethodsSchema, 'path?': 'string' })

export type EndpointSchema = typeof EndpointSchema.infer

export const EndpointsSchema = type(EndpointSchema).array()

export type EndpointsSchema = typeof EndpointsSchema.infer

export const FieldLimitsSchema = type({ 'max_query_depth?': 'number.integer' })

export type FieldLimitsSchema = typeof FieldLimitsSchema.infer

export const FieldAccessDefinitionSchema = type({
  'field_name?': 'string',
  'limits?': FieldLimitsSchema,
  'type_name?': 'string',
})

export type FieldAccessDefinitionSchema = typeof FieldAccessDefinitionSchema.infer

export const AccessDefinitionSchema = type({
  'allowance_scope?': 'string',
  'allowed_types?': type(type(GraphqlTypeSchema).array()).or('null'),
  'allowed_urls?': type(type(AccessSpecSchema).array()).or('null'),
  'api_id?': 'string',
  'api_name?': 'string',
  'disable_introspection?': 'boolean',
  'endpoints?': EndpointsSchema,
  'field_access_rights?': type(type(FieldAccessDefinitionSchema).array()).or('null'),
  'limit?': APILimitSchema,
  'restricted_types?': type(type(GraphqlTypeSchema).array()).or('null'),
  'versions?': 'string[] | null',
})

export type AccessDefinitionSchema = typeof AccessDefinitionSchema.infer

export const AllowanceSchema = type({ 'enabled?': 'boolean', 'ignoreCase?': 'boolean' })

export type AllowanceSchema = typeof AllowanceSchema.infer

export const ApiAllKeysSchema = type({ 'keys?': 'string[] | null' })

export type ApiAllKeysSchema = typeof ApiAllKeysSchema.infer

export const ApiModifyKeySuccessSchema = type({
  'action?': 'string',
  'key?': 'string',
  'key_hash?': 'string',
  'status?': 'string',
})

export type ApiModifyKeySuccessSchema = typeof ApiModifyKeySuccessSchema.infer

export const ApiStatusMessageSchema = type({ 'message?': 'string', 'status?': 'string' })

export type ApiStatusMessageSchema = typeof ApiStatusMessageSchema.infer

export const AuthSourceSchema = type({ 'enabled?': 'boolean', 'name?': 'string' })

export type AuthSourceSchema = typeof AuthSourceSchema.infer

export const AuthSourcesSchema = type({
  'cookie?': AuthSourceSchema,
  'header?': AuthSourceSchema,
  'query?': AuthSourceSchema,
})

export type AuthSourcesSchema = typeof AuthSourcesSchema.infer

export const IDExtractorConfigSchema = type({
  'formParamName?': 'string',
  'headerName?': 'string',
  'regexp?': 'string',
  'regexpMatchIndex?': 'number.integer',
  'xPathExp?': 'string',
})

export type IDExtractorConfigSchema = typeof IDExtractorConfigSchema.infer

export const IDExtractorSchema = type({
  'config?': IDExtractorConfigSchema,
  'enabled?': 'boolean',
  'source?': 'string',
  'with?': 'string',
})

export type IDExtractorSchema = typeof IDExtractorSchema.infer

export const AuthenticationPluginSchema = type({
  'enabled?': 'boolean',
  'functionName?': 'string',
  'idExtractor?': IDExtractorSchema,
  'path?': 'string',
  'rawBodyOnly?': 'boolean',
})

export type AuthenticationPluginSchema = typeof AuthenticationPluginSchema.infer

export const CustomPluginAuthenticationSchema = type({
  'AuthSources?': AuthSourcesSchema,
  'config?': AuthenticationPluginSchema,
  'enabled?': 'boolean',
})

export type CustomPluginAuthenticationSchema = typeof CustomPluginAuthenticationSchema.infer

export const HMACSchema = type({
  'AuthSources?': AuthSourcesSchema,
  'allowedAlgorithms?': 'string[]',
  'allowedClockSkew?': 'number',
  'enabled?': 'boolean',
})

export type HMACSchema = typeof HMACSchema.infer

export const ClientToPolicySchema = type({ 'clientId?': 'string', 'policyId?': 'string' })

export type ClientToPolicySchema = typeof ClientToPolicySchema.infer

export const ProviderType2Schema = type({
  'clientToPolicyMapping?': type(ClientToPolicySchema).array(),
  'issuer?': 'string',
})

export type ProviderType2Schema = typeof ProviderType2Schema.infer

export const ScopeToPolicySchema = type({ 'policyId?': 'string', 'scope?': 'string' })

export type ScopeToPolicySchema = typeof ScopeToPolicySchema.infer

export const ScopesType2Schema = type({
  'claimName?': 'string',
  'scopeToPolicyMapping?': type(ScopeToPolicySchema).array(),
})

export type ScopesType2Schema = typeof ScopesType2Schema.infer

export const OIDCSchema = type({
  'AuthSources?': AuthSourcesSchema,
  'enabled?': 'boolean',
  'providers?': type(ProviderType2Schema).array(),
  'scopes?': ScopesType2Schema,
  'segregateByClientId?': 'boolean',
})

export type OIDCSchema = typeof OIDCSchema.infer

export const SecuritySchemesSchema = type({ '[string]': 'unknown' })

export type SecuritySchemesSchema = typeof SecuritySchemesSchema.infer

export const AuthenticationSchema = type({
  'baseIdentityProvider?': 'string',
  'custom?': CustomPluginAuthenticationSchema,
  'enabled?': 'boolean',
  'hmac?': HMACSchema,
  'oidc?': OIDCSchema,
  'securitySchemes?': SecuritySchemesSchema,
  'stripAuthorizationData?': 'boolean',
})

export type AuthenticationSchema = typeof AuthenticationSchema.infer

export const BasicAuthDataSchema = type({ 'hash_type?': 'string', 'password?': 'string' })

export type BasicAuthDataSchema = typeof BasicAuthDataSchema.infer

export const HttpHeaderSchema = type({ '[string]': 'string[]' })

export type HttpHeaderSchema = typeof HttpHeaderSchema.infer

export const BatchReplyUnitSchema = type({
  'body?': 'string',
  'code?': 'number.integer',
  'headers?': HttpHeaderSchema,
  'relative_url?': 'string',
})

export type BatchReplyUnitSchema = typeof BatchReplyUnitSchema.infer

export const RequestDefinitionSchema = type({
  'body?': 'string',
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'method?': 'string',
  'relative_url?': 'string',
})

export type RequestDefinitionSchema = typeof RequestDefinitionSchema.infer

export const BatchRequestStructureSchema = type({
  'requests?': type(type(RequestDefinitionSchema).array()).or('null'),
  'suppress_parallel_execution?': 'boolean',
})

export type BatchRequestStructureSchema = typeof BatchRequestStructureSchema.infer

export const BooleanQueryParamSchema = type('boolean')

export type BooleanQueryParamSchema = typeof BooleanQueryParamSchema.infer

export const CORSSchema = type({
  'allowCredentials?': 'boolean',
  'allowedHeaders?': 'string[]',
  'allowedMethods?': 'string[]',
  'allowedOrigins?': 'string[]',
  'debug?': 'boolean',
  'enabled?': 'boolean',
  'exposedHeaders?': 'string[]',
  'maxAge?': 'number.integer',
  'optionsPassthrough?': 'boolean',
})

export type CORSSchema = typeof CORSSchema.infer

export const CacheSchema = type({
  'cacheAllSafeRequests?': 'boolean',
  'cacheByHeaders?': 'string[]',
  'cacheResponseCodes?': 'number.integer[]',
  'controlTTLHeaderName?': 'string',
  'enableUpstreamCacheControl?': 'boolean',
  'enabled?': 'boolean',
  'timeout?': 'number.integer',
})

export type CacheSchema = typeof CacheSchema.infer

export const CachePluginSchema = type({
  'cacheByRegex?': 'string',
  'cacheResponseCodes?': 'number.integer[]',
  'enabled?': 'boolean',
  'timeout?': 'number.integer',
})

export type CachePluginSchema = typeof CachePluginSchema.infer

export const PinnedPublicKeySchema = type({ 'domain?': 'string', 'publicKeys?': 'string[] | null' })

export type PinnedPublicKeySchema = typeof PinnedPublicKeySchema.infer

export const PinnedPublicKeysSchema = type(type(PinnedPublicKeySchema).array()).or('null')

export type PinnedPublicKeysSchema = typeof PinnedPublicKeysSchema.infer

export const CertificatePinningSchema = type({
  'domainToPublicKeysMapping?': PinnedPublicKeysSchema,
  'enabled?': 'boolean',
})

export type CertificatePinningSchema = typeof CertificatePinningSchema.infer

export const PkixNameSchema = type({})

export type PkixNameSchema = typeof PkixNameSchema.infer

export const CertsCertificateMetaSchema = type({
  'dns_names?': 'string[]',
  'fingerprint?': 'string',
  'has_private?': 'boolean',
  'id?': 'string',
  'is_ca?': 'boolean',
  'issuer?': PkixNameSchema,
  'not_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'not_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'subject?': PkixNameSchema,
})

export type CertsCertificateMetaSchema = typeof CertsCertificateMetaSchema.infer

export const CircuitBreakerSchema = type({
  'coolDownPeriod?': 'number.integer',
  'enabled?': 'boolean',
  'halfOpenStateEnabled?': 'boolean',
  'sampleSize?': 'number.integer',
  'threshold?': 'number',
})

export type CircuitBreakerSchema = typeof CircuitBreakerSchema.infer

export const ClientCertificatesSchema = type({
  'allowlist?': 'string[] | null',
  'enabled?': 'boolean',
})

export type ClientCertificatesSchema = typeof ClientCertificatesSchema.infer

export const ContextVariablesSchema = type({ 'enabled?': 'boolean' })

export type ContextVariablesSchema = typeof ContextVariablesSchema.infer

export const CustomPluginSchema = type({
  'enabled?': 'boolean',
  'functionName?': 'string',
  'path?': 'string',
  'rawBodyOnly?': 'boolean',
  'requireSession?': 'boolean',
})

export type CustomPluginSchema = typeof CustomPluginSchema.infer

export const CustomPluginsSchema = type(CustomPluginSchema).array()

export type CustomPluginsSchema = typeof CustomPluginsSchema.infer

export const DetailedActivityLogsSchema = type({ 'enabled?': 'boolean' })

export type DetailedActivityLogsSchema = typeof DetailedActivityLogsSchema.infer

export const DetailedTracingSchema = type({ 'enabled?': 'boolean' })

export type DetailedTracingSchema = typeof DetailedTracingSchema.infer

export const DomainSchema = type({
  'certificates?': 'string[]',
  'enabled?': 'boolean',
  'name?': 'string',
})

export type DomainSchema = typeof DomainSchema.infer

export const DomainToCertificateSchema = type({ 'certificate?': 'string', 'domain?': 'string' })

export type DomainToCertificateSchema = typeof DomainToCertificateSchema.infer

export const EndpointPostPluginSchema = type({
  'enabled?': 'boolean',
  'functionName?': 'string',
  'name?': 'string',
  'path?': 'string',
})

export type EndpointPostPluginSchema = typeof EndpointPostPluginSchema.infer

export const EndpointPostPluginsSchema = type(EndpointPostPluginSchema).array()

export type EndpointPostPluginsSchema = typeof EndpointPostPluginsSchema.infer

export const EnforceTimeoutSchema = type({ 'enabled?': 'boolean', 'value?': 'number.integer' })

export type EnforceTimeoutSchema = typeof EnforceTimeoutSchema.infer

export const EventHandlerSchema = type({
  'enabled?': 'boolean',
  'id?': 'string',
  'name?': 'string',
  'trigger?': 'string',
  'type?': 'string',
})

export type EventHandlerSchema = typeof EventHandlerSchema.infer

export const EventHandlersSchema = type(EventHandlerSchema).array()

export type EventHandlersSchema = typeof EventHandlersSchema.infer

export const FromOASExamplesSchema = type({
  'code?': 'number.integer',
  'contentType?': 'string',
  'enabled?': 'boolean',
  'exampleName?': 'string',
})

export type FromOASExamplesSchema = typeof FromOASExamplesSchema.infer

export const GatewayTagsSchema = type({ 'enabled?': 'boolean', 'tags?': 'string[] | null' })

export type GatewayTagsSchema = typeof GatewayTagsSchema.infer

export const PluginBundleSchema = type({ 'enabled?': 'boolean', 'path?': 'string' })

export type PluginBundleSchema = typeof PluginBundleSchema.infer

export const PluginConfigDataSchema = type({
  'enabled?': 'boolean',
  'value?': type(type({ '[string]': 'unknown' })).or('null'),
})

export type PluginConfigDataSchema = typeof PluginConfigDataSchema.infer

export const PluginConfigSchema = type({
  'bundle?': PluginBundleSchema,
  'data?': PluginConfigDataSchema,
  'driver?': 'string',
})

export type PluginConfigSchema = typeof PluginConfigSchema.infer

export const PostAuthenticationPluginSchema = type({ 'plugins?': CustomPluginsSchema })

export type PostAuthenticationPluginSchema = typeof PostAuthenticationPluginSchema.infer

export const PostPluginSchema = type({ 'plugins?': CustomPluginsSchema })

export type PostPluginSchema = typeof PostPluginSchema.infer

export const PrePluginSchema = type({ 'plugins?': CustomPluginsSchema })

export type PrePluginSchema = typeof PrePluginSchema.infer

export const ResponsePluginSchema = type({ 'plugins?': CustomPluginsSchema })

export type ResponsePluginSchema = typeof ResponsePluginSchema.infer

export const TrafficLogsSchema = type({ 'enabled?': 'boolean' })

export type TrafficLogsSchema = typeof TrafficLogsSchema.infer

export const HeaderSchema = type({ 'name?': 'string', 'value?': 'string' })

export type HeaderSchema = typeof HeaderSchema.infer

export const HeadersSchema = type(HeaderSchema).array()

export type HeadersSchema = typeof HeadersSchema.infer

export const TransformHeadersSchema = type({
  'add?': HeadersSchema,
  'enabled?': 'boolean',
  'remove?': 'string[]',
})

export type TransformHeadersSchema = typeof TransformHeadersSchema.infer

export const GlobalSchema = type({
  'cache?': CacheSchema,
  'contextVariables?': ContextVariablesSchema,
  'cors?': CORSSchema,
  'pluginConfig?': PluginConfigSchema,
  'postAuthenticationPlugin?': PostAuthenticationPluginSchema,
  'postAuthenticationPlugins?': CustomPluginsSchema,
  'postPlugin?': PostPluginSchema,
  'postPlugins?': CustomPluginsSchema,
  'prePlugin?': PrePluginSchema,
  'prePlugins?': CustomPluginsSchema,
  'responsePlugin?': ResponsePluginSchema,
  'responsePlugins?': CustomPluginsSchema,
  'trafficLogs?': TrafficLogsSchema,
  'transformRequestHeaders?': TransformHeadersSchema,
  'transformResponseHeaders?': TransformHeadersSchema,
})

export type GlobalSchema = typeof GlobalSchema.infer

export const GraphAccessDefinitionSchema = type({})

export type GraphAccessDefinitionSchema = typeof GraphAccessDefinitionSchema.infer

export const HealthCheckItemSchema = type({
  'componentId?': 'string',
  'componentType?': 'string',
  'output?': 'string',
  'status?': "'pass' | 'fail' | 'warn'",
  'time?': 'string',
})

export type HealthCheckItemSchema = typeof HealthCheckItemSchema.infer

export const HealthCheckResponseSchema = type({
  'description?': 'string',
  'details?': type({ '[string]': HealthCheckItemSchema }),
  'output?': 'string',
  'status?': "'pass' | 'fail' | 'warn'",
  'version?': 'string',
})

export type HealthCheckResponseSchema = typeof HealthCheckResponseSchema.infer

export const StateSchema = type({ 'active?': 'boolean', 'internal?': 'boolean' })

export type StateSchema = typeof StateSchema.infer

export const VersionToIDSchema = type({ 'id?': 'string', 'name?': 'string' })

export type VersionToIDSchema = typeof VersionToIDSchema.infer

export const VersioningSchema = type({
  'default?': 'string',
  'enabled?': 'boolean',
  'fallbackToDefault?': 'boolean',
  'key?': 'string',
  'location?': 'string',
  'name?': 'string',
  'stripVersioningData?': 'boolean',
  'urlVersioningPattern?': 'string',
  'versions?': type(type(VersionToIDSchema).array()).or('null'),
})

export type VersioningSchema = typeof VersioningSchema.infer

export const InfoSchema = type({
  'dbId?': 'string',
  'expiration?': 'string',
  'id?': 'string',
  'name?': 'string',
  'orgId?': 'string',
  'state?': StateSchema,
  'versioning?': VersioningSchema,
})

export type InfoSchema = typeof InfoSchema.infer

export const InternalSchema = type({ 'enabled?': 'boolean' })

export type InternalSchema = typeof InternalSchema.infer

export const JWTDataSchema = type({ 'secret?': 'string' })

export type JWTDataSchema = typeof JWTDataSchema.infer

export const ListenPathSchema = type({ 'strip?': 'boolean', 'value?': 'string' })

export type ListenPathSchema = typeof ListenPathSchema.infer

export const TrackEndpointSchema = type({ 'enabled?': 'boolean' })

export type TrackEndpointSchema = typeof TrackEndpointSchema.infer

export const MockResponseSchema = type({
  'body?': 'string',
  'code?': 'number.integer',
  'enabled?': 'boolean',
  'fromOASExamples?': FromOASExamplesSchema,
  'headers?': HeadersSchema,
})

export type MockResponseSchema = typeof MockResponseSchema.infer

export const RateLimitEndpointSchema = type({
  'enabled?': 'boolean',
  'per?': 'number.integer',
  'rate?': 'number.integer',
})

export type RateLimitEndpointSchema = typeof RateLimitEndpointSchema.infer

export const RequestSizeLimitSchema = type({ 'enabled?': 'boolean', 'value?': 'number.integer' })

export type RequestSizeLimitSchema = typeof RequestSizeLimitSchema.infer

export const TransformBodySchema = type({
  'body?': 'string',
  'enabled?': 'boolean',
  'format?': 'string',
  'path?': 'string',
})

export type TransformBodySchema = typeof TransformBodySchema.infer

export const TransformRequestMethodSchema = type({ 'enabled?': 'boolean', 'toMethod?': 'string' })

export type TransformRequestMethodSchema = typeof TransformRequestMethodSchema.infer

export const URLRewriteRuleSchema = type({
  'in?': 'string',
  'name?': 'string',
  'negate?': 'boolean',
  'pattern?': 'string',
})

export type URLRewriteRuleSchema = typeof URLRewriteRuleSchema.infer

export const URLRewriteTriggerSchema = type({
  'condition?': 'string',
  'rewriteTo?': 'string',
  'rules?': type(URLRewriteRuleSchema).array(),
})

export type URLRewriteTriggerSchema = typeof URLRewriteTriggerSchema.infer

export const URLRewriteSchema = type({
  'enabled?': 'boolean',
  'pattern?': 'string',
  'rewriteTo?': 'string',
  'triggers?': type(URLRewriteTriggerSchema).array(),
})

export type URLRewriteSchema = typeof URLRewriteSchema.infer

export const ValidateRequestSchema = type({
  'enabled?': 'boolean',
  'errorResponseCode?': 'number.integer',
})

export type ValidateRequestSchema = typeof ValidateRequestSchema.infer

export const VirtualEndpointSchema = type({
  'body?': 'string',
  'enabled?': 'boolean',
  'functionName?': 'string',
  'name?': 'string',
  'path?': 'string',
  'proxyOnError?': 'boolean',
  'requireSession?': 'boolean',
})

export type VirtualEndpointSchema = typeof VirtualEndpointSchema.infer

export const OperationSchema = type({
  'allow?': AllowanceSchema,
  'block?': AllowanceSchema,
  'cache?': CachePluginSchema,
  'circuitBreaker?': CircuitBreakerSchema,
  'doNotTrackEndpoint?': TrackEndpointSchema,
  'enforceTimeout?': EnforceTimeoutSchema,
  'ignoreAuthentication?': AllowanceSchema,
  'internal?': InternalSchema,
  'mockResponse?': MockResponseSchema,
  'postPlugins?': EndpointPostPluginsSchema,
  'rateLimit?': RateLimitEndpointSchema,
  'requestSizeLimit?': RequestSizeLimitSchema,
  'trackEndpoint?': TrackEndpointSchema,
  'transformRequestBody?': TransformBodySchema,
  'transformRequestHeaders?': TransformHeadersSchema,
  'transformRequestMethod?': TransformRequestMethodSchema,
  'transformResponseBody?': TransformBodySchema,
  'transformResponseHeaders?': TransformHeadersSchema,
  'urlRewrite?': URLRewriteSchema,
  'validateRequest?': ValidateRequestSchema,
  'virtualEndpoint?': VirtualEndpointSchema,
})

export type OperationSchema = typeof OperationSchema.infer

export const OperationsSchema = type({ '[string]': OperationSchema })

export type OperationsSchema = typeof OperationsSchema.infer

export const MiddlewareSchema = type({ 'global?': GlobalSchema, 'operations?': OperationsSchema })

export type MiddlewareSchema = typeof MiddlewareSchema.infer

export const MonitorSchema = type({ 'trigger_limits?': 'number[] | null' })

export type MonitorSchema = typeof MonitorSchema.infer

export const MutualTLSSchema = type({
  'domainToCertificateMapping?': type(type(DomainToCertificateSchema).array()).or('null'),
  'enabled?': 'boolean',
})

export type MutualTLSSchema = typeof MutualTLSSchema.infer

export const NewClientRequestSchema = type({
  'api_id?': 'string',
  'client_id?': 'string',
  'description?': 'string',
  'meta_data?': type(type({ '[string]': 'string' })).or('null'),
  'policy_id?': 'string',
  'redirect_uri?': 'string',
  'secret?': 'string',
})

export type NewClientRequestSchema = typeof NewClientRequestSchema.infer

export const OASSchemaResponseSchema = type({
  'message?': 'string',
  'schema?': 'unknown',
  'status?': 'string',
})

export type OASSchemaResponseSchema = typeof OASSchemaResponseSchema.infer

export const OAuthClientTokenSchema = type({ 'code?': 'string', 'expires?': 'number.integer' })

export type OAuthClientTokenSchema = typeof OAuthClientTokenSchema.infer

export const PaginationStatusSchema = type({
  'page_num?': 'number.integer',
  'page_size?': 'number.integer',
  'page_total?': 'number.integer',
})

export type PaginationStatusSchema = typeof PaginationStatusSchema.infer

export const PaginatedOAuthClientTokensSchema = type({
  'Pagination?': PaginationStatusSchema,
  'Tokens?': type(type(OAuthClientTokenSchema).array()).or('null'),
})

export type PaginatedOAuthClientTokensSchema = typeof PaginatedOAuthClientTokensSchema.infer

export const PolicyPartitionsSchema = type({
  'acl?': 'boolean',
  'complexity?': 'boolean',
  'per_api?': 'boolean',
  'quota?': 'boolean',
  'rate_limit?': 'boolean',
})

export type PolicyPartitionsSchema = typeof PolicyPartitionsSchema.infer

export const PolicySchema = type({
  '_id?': 'string',
  'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
  'active?': 'boolean',
  'enable_http_signature_validation?': 'boolean',
  'graphql_access_rights?': type(type({ '[string]': GraphAccessDefinitionSchema })).or('null'),
  'hmac_enabled?': 'boolean',
  'id?': 'string',
  'is_inactive?': 'boolean',
  'key_expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_updated?': 'string',
  'max_query_depth?': 'number.integer',
  'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
  'name?': 'string',
  'org_id?': 'string',
  'partitions?': PolicyPartitionsSchema,
  'per?': 'number',
  'post_expiry_action?': type("'retain' | 'delete'").describe(
    'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
  ),
  'post_expiry_grace_period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
    ),
  'quota_max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quota_renewal_rate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rate?': 'number',
  'smoothing?': RateLimitSmoothingSchema,
  'tags?': 'string[] | null',
  'throttle_interval?': 'number',
  'throttle_retry_limit?': 'number.integer',
})

export type PolicySchema = typeof PolicySchema.infer

export const PolicyUpdateObjSchema = type({
  'apply_policies?': 'string[] | null',
  'policy?': 'string',
})

export type PolicyUpdateObjSchema = typeof PolicyUpdateObjSchema.infer

export const RateLimitSchema = type({
  'enabled?': 'boolean',
  'per?': 'number.integer',
  'rate?': 'number.integer',
})

export type RateLimitSchema = typeof RateLimitSchema.infer

export const ServerSchema = type({
  'authentication?': AuthenticationSchema,
  'clientCertificates?': ClientCertificatesSchema,
  'customDomain?': DomainSchema,
  'detailedActivityLogs?': DetailedActivityLogsSchema,
  'detailedTracing?': DetailedTracingSchema,
  'eventHandlers?': EventHandlersSchema,
  'gatewayTags?': GatewayTagsSchema,
  'listenPath?': ListenPathSchema,
})

export type ServerSchema = typeof ServerSchema.infer

export const ServiceDiscoveryCacheSchema = type({
  'enabled?': 'boolean',
  'timeout?': 'number.integer',
})

export type ServiceDiscoveryCacheSchema = typeof ServiceDiscoveryCacheSchema.infer

export const ServiceDiscoverySchema = type({
  'cache?': ServiceDiscoveryCacheSchema,
  'cacheTimeout?': 'number.integer',
  'dataPath?': 'string',
  'enabled?': 'boolean',
  'endpointReturnsList?': 'boolean',
  'parentDataPath?': 'string',
  'portDataPath?': 'string',
  'queryEndpoint?': 'string',
  'targetPath?': 'string',
  'useNestedQuery?': 'boolean',
  'useTargetList?': 'boolean',
})

export type ServiceDiscoverySchema = typeof ServiceDiscoverySchema.infer

export const SessionStateSchema = type({
  'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
  'alias?': 'string',
  'allowance?': 'number',
  'apply_policies?': 'string[] | null',
  'apply_policy_id?': type('string').describe(
    'deprecated use apply_policies going forward instead to send a list of policies ids',
  ),
  'basic_auth_data?': BasicAuthDataSchema,
  'certificate?': 'string',
  'data_expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enable_detail_recording?': type('boolean').describe(
    'deprecated use enable_detailed_recording going forward instead',
  ),
  'enable_detailed_recording?': 'boolean',
  'enable_http_signature_validation?': 'boolean',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hmac_enabled?': 'boolean',
  'hmac_string?': 'string',
  'id_extractor_deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_inactive?': 'boolean',
  'jwt_data?': JWTDataSchema,
  'last_check?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_updated?': 'string',
  'max_query_depth?': 'number.integer',
  'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
  'monitor?': MonitorSchema,
  'oauth_client_id?': 'string',
  'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
  'org_id?': 'string',
  'per?': 'number',
  'post_expiry_action?': type("'retain' | 'delete'").describe(
    'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
  ),
  'post_expiry_grace_period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
    ),
  'quota_max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quota_remaining?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quota_renewal_rate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quota_renews?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rate?': 'number',
  'rsa_certificate_id?': 'string',
  'session_lifetime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'smoothing?': RateLimitSmoothingSchema,
  'tags?': 'string[] | null',
  'throttle_interval?': 'number',
  'throttle_retry_limit?': 'number.integer',
})

export type SessionStateSchema = typeof SessionStateSchema.infer

export const TestSchema = type({ 'serviceDiscovery?': ServiceDiscoverySchema })

export type TestSchema = typeof TestSchema.infer

export const TraceHttpRequestSchema = type({
  'body?': 'string',
  'headers?': HttpHeaderSchema,
  'method?': 'string',
  'path?': 'string',
})

export type TraceHttpRequestSchema = typeof TraceHttpRequestSchema.infer

export const UpstreamSchema = type({
  'certificatePinning?': CertificatePinningSchema,
  'mutualTLS?': MutualTLSSchema,
  'rateLimit?': RateLimitSchema,
  'serviceDiscovery?': ServiceDiscoverySchema,
  'test?': TestSchema,
  'url?': 'string',
})

export type UpstreamSchema = typeof UpstreamSchema.infer

export const XTykAPIGatewaySchema = type({
  'info?': InfoSchema,
  'middleware?': MiddlewareSchema,
  'server?': ServerSchema,
  'upstream?': UpstreamSchema,
})

export type XTykAPIGatewaySchema = typeof XTykAPIGatewaySchema.infer

export const TykVendorExtensionSchema = type({ 'x-tyk-api-gateway?': XTykAPIGatewaySchema })

export type TykVendorExtensionSchema = typeof TykVendorExtensionSchema.infer

export const TraceRequestSchema = type('unknown | unknown')

export type TraceRequestSchema = typeof TraceRequestSchema.infer

export const TraceResponseSchema = type({
  'logs?': 'string',
  'message?': 'string',
  'response?': 'string',
})

export type TraceResponseSchema = typeof TraceResponseSchema.infer

export const VersionMetaSchema = type({
  'expirationDate?': 'string',
  'id?': 'string',
  'internal?': 'boolean',
  'isDefaultVersion?': 'boolean',
  'name?': 'string',
  'versionName?': 'string',
})

export type VersionMetaSchema = typeof VersionMetaSchema.infer

export const VersionMetasSchema = type({
  'apis?': type(type(VersionMetaSchema).array()).or('null'),
  'status?': 'string',
})

export type VersionMetasSchema = typeof VersionMetasSchema.infer
