import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  APIAllCertificateBasicsSchema,
  APIAllCertificatesSchema,
  APICertificateStatusMessageSchema,
  APIDefinitionSchema,
  AccessDefinitionSchema,
  AnalyticsPluginConfigSchema,
  ApiAllKeysSchema,
  ApiModifyKeySuccessSchema,
  ApiStatusMessageSchema,
  AuthConfigSchema,
  AuthProviderMetaSchema,
  BasicAuthDataSchema,
  BooleanQueryParamSchema,
  CORSConfigSchema,
  CacheOptionsSchema,
  CertsCertificateMetaSchema,
  ErrorOverrideSchema,
  EventHandlerMetaConfigSchema,
  ExternalOAuthSchema,
  GlobalRateLimitSchema,
  GraphAccessDefinitionSchema,
  GraphQLConfigSchema,
  JWTDataSchema,
  MiddlewareSectionSchema,
  MonitorSchema,
  NewClientRequestSchema,
  NotificationsManagerSchema,
  OASSchemaResponseSchema,
  OAuthClientTokenSchema,
  OpenIDOptionsSchema,
  PaginatedOAuthClientTokensSchema,
  PolicyPartitionsSchema,
  PolicySchema,
  ProxyConfigSchema,
  RateLimitSmoothingSchema,
  RequestSigningMetaSchema,
  ResponseProcessorSchema,
  ScopesSchema,
  SessionProviderMetaSchema,
  SessionStateSchema,
  TraceRequestSchema,
  TraceResponseSchema,
  TykVendorExtensionSchema,
  UptimeTestsSchema,
  VersionDataSchema,
  VersionDefinitionSchema,
  VersionMetasSchema,
} from '../components'

export const getTykApis = os
  .route({
    method: 'GET',
    path: '/tyk/apis',
    tags: ['APIs'],
    summary: 'Get list of apis',
    description: 'List APIs from Tyk Gateway',
    successDescription: 'List of API definitions.',
  })
  .output(type(APIDefinitionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykApis = os
  .route({
    method: 'POST',
    path: '/tyk/apis',
    tags: ['APIs'],
    summary: 'Create an API',
    description:
      'Create API. A single Tyk node can have its API Definitions queried, deleted and updated remotely. This functionality enables you to remotely update your Tyk definitions without having to manage the files manually.',
    successDescription: 'API created.',
  })
  .input(
    type({
      'base_api_id?': type('string'),
      'base_api_version_name?': type('string'),
      'new_version_name?': type('string'),
      'set_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CORS?': CORSConfigSchema,
      'active?': type('boolean'),
      'allowed_ips?': type('string[] | null'),
      'analytics_plugin?': AnalyticsPluginConfigSchema,
      'api_id?': type('string'),
      'auth?': AuthConfigSchema,
      'auth_configs?': type(type({ '[string]': AuthConfigSchema })).or('null'),
      'auth_provider?': AuthProviderMetaSchema,
      'base_identity_provided_by?': type('string'),
      'basic_auth?': type({
        'body_password_regexp?': 'string',
        'body_user_regexp?': 'string',
        'cache_ttl?': 'number.integer',
        'disable_caching?': 'boolean',
        'extract_from_body?': 'boolean',
      }),
      'blacklisted_ips?': type('string[] | null'),
      'cache_options?': CacheOptionsSchema,
      'certificate_pinning_disabled?': type('boolean'),
      'certificates?': type('string[] | null'),
      'client_certificates?': type('string[] | null'),
      'config_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'config_data_disabled?': type('boolean'),
      'custom_middleware?': MiddlewareSectionSchema,
      'custom_middleware_bundle?': type('string'),
      'custom_middleware_bundle_disabled?': type('boolean'),
      'custom_plugin_auth_enabled?': type('boolean'),
      'definition?': VersionDefinitionSchema,
      'detailed_tracing?': type('boolean'),
      'disable_quota?': type('boolean'),
      'disable_rate_limit?': type('boolean'),
      'do_not_track?': type('boolean'),
      'domain?': type('string'),
      'domain_disabled?': type('boolean'),
      'dont_set_quota_on_create?': type('boolean'),
      'enable_batch_request_support?': type('boolean'),
      'enable_context_vars?': type('boolean'),
      'enable_coprocess_auth?': type('boolean'),
      'enable_detailed_recording?': type('boolean'),
      'enable_ip_blacklisting?': type('boolean'),
      'enable_ip_whitelisting?': type('boolean'),
      'enable_jwt?': type('boolean'),
      'enable_proxy_protocol?': type('boolean'),
      'enable_signature_checking?': type('boolean'),
      'event_handlers?': EventHandlerMetaConfigSchema,
      'expiration?': type('string'),
      'expire_analytics_after?': type('number.integer'),
      'external_oauth?': ExternalOAuthSchema,
      'global_rate_limit?': GlobalRateLimitSchema,
      'graphql?': GraphQLConfigSchema,
      'hmac_allowed_algorithms?': type('string[] | null'),
      'hmac_allowed_clock_skew?': type('number'),
      'id?': type('string'),
      'idp_client_id_mapping_disabled?': type('boolean'),
      'internal?': type('boolean'),
      'is_oas?': type('boolean'),
      'jwt_client_base_field?': type('string'),
      'jwt_default_policies?': type('string[] | null'),
      'jwt_expires_at_validation_skew?': type('number.integer >= 0'),
      'jwt_identity_base_field?': type('string'),
      'jwt_issued_at_validation_skew?': type('number.integer >= 0'),
      'jwt_not_before_validation_skew?': type('number.integer >= 0'),
      'jwt_policy_field_name?': type('string'),
      'jwt_scope_claim_name?': type('string'),
      'jwt_scope_to_policy_mapping?': type(type({ '[string]': 'string' })).or('null'),
      'jwt_signing_method?': type('string'),
      'jwt_skip_kid?': type('boolean'),
      'jwt_source?': type('string'),
      'listen_port?': type('number.integer'),
      'name?': type('string'),
      'notifications?': NotificationsManagerSchema,
      'oauth_meta?': type({
        'allowed_access_types?': 'string[] | null',
        'allowed_authorize_types?': 'string[] | null',
        'auth_login_redirect?': 'string',
      }),
      'openid_options?': OpenIDOptionsSchema,
      'org_id?': type('string'),
      'pinned_public_keys?': type(type({ '[string]': 'string' })).or('null'),
      'protocol?': type('string'),
      'proxy?': ProxyConfigSchema,
      'request_signing?': RequestSigningMetaSchema,
      'response_processors?': type(type(ResponseProcessorSchema).array()).or('null'),
      'scopes?': ScopesSchema,
      'session_lifetime?': type('number.integer'),
      'session_lifetime_respects_key_expiration?': type('boolean'),
      'session_provider?': SessionProviderMetaSchema,
      'slug?': type('string'),
      'strip_auth_data?': type('boolean'),
      'tag_headers?': type('string[] | null'),
      'tags?': type('string[] | null'),
      'tags_disabled?': type('boolean'),
      'upstream_certificates?': type(type({ '[string]': 'string' })).or('null'),
      'upstream_certificates_disabled?': type('boolean'),
      'uptime_tests?': UptimeTestsSchema,
      'use_basic_auth?': type('boolean'),
      'use_go_plugin_auth?': type('boolean'),
      'use_keyless?': type('boolean'),
      'use_mutual_tls_auth?': type('boolean'),
      'use_oauth2?': type('boolean'),
      'use_openid?': type('boolean'),
      'use_standard_auth?': type('boolean'),
      'version_data?': VersionDataSchema,
      'error_overrides?': type(type({ '[string]': type(ErrorOverrideSchema).array() })).or('null'),
      'error_overrides_disabled?': type('boolean'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisApiID = os
  .route({
    method: 'GET',
    path: '/tyk/apis/{apiID}',
    tags: ['APIs'],
    summary: "Get API definition with it's ID.",
    description: 'Get API definition from Tyk Gateway.',
    successDescription: 'API definition.',
  })
  .input(type({ apiID: type('string') }))
  .output(APIDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykApisApiID = os
  .route({
    method: 'PUT',
    path: '/tyk/apis/{apiID}',
    tags: ['APIs'],
    summary: 'Updating an API definition with its ID.',
    description:
      'Updating an API definition uses the same signature and object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\nUpdating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
    successDescription: 'API updated.',
  })
  .input(
    type({
      apiID: type('string'),
      'CORS?': CORSConfigSchema,
      'active?': type('boolean'),
      'allowed_ips?': type('string[] | null'),
      'analytics_plugin?': AnalyticsPluginConfigSchema,
      'api_id?': type('string'),
      'auth?': AuthConfigSchema,
      'auth_configs?': type(type({ '[string]': AuthConfigSchema })).or('null'),
      'auth_provider?': AuthProviderMetaSchema,
      'base_identity_provided_by?': type('string'),
      'basic_auth?': type({
        'body_password_regexp?': 'string',
        'body_user_regexp?': 'string',
        'cache_ttl?': 'number.integer',
        'disable_caching?': 'boolean',
        'extract_from_body?': 'boolean',
      }),
      'blacklisted_ips?': type('string[] | null'),
      'cache_options?': CacheOptionsSchema,
      'certificate_pinning_disabled?': type('boolean'),
      'certificates?': type('string[] | null'),
      'client_certificates?': type('string[] | null'),
      'config_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'config_data_disabled?': type('boolean'),
      'custom_middleware?': MiddlewareSectionSchema,
      'custom_middleware_bundle?': type('string'),
      'custom_middleware_bundle_disabled?': type('boolean'),
      'custom_plugin_auth_enabled?': type('boolean'),
      'definition?': VersionDefinitionSchema,
      'detailed_tracing?': type('boolean'),
      'disable_quota?': type('boolean'),
      'disable_rate_limit?': type('boolean'),
      'do_not_track?': type('boolean'),
      'domain?': type('string'),
      'domain_disabled?': type('boolean'),
      'dont_set_quota_on_create?': type('boolean'),
      'enable_batch_request_support?': type('boolean'),
      'enable_context_vars?': type('boolean'),
      'enable_coprocess_auth?': type('boolean'),
      'enable_detailed_recording?': type('boolean'),
      'enable_ip_blacklisting?': type('boolean'),
      'enable_ip_whitelisting?': type('boolean'),
      'enable_jwt?': type('boolean'),
      'enable_proxy_protocol?': type('boolean'),
      'enable_signature_checking?': type('boolean'),
      'event_handlers?': EventHandlerMetaConfigSchema,
      'expiration?': type('string'),
      'expire_analytics_after?': type('number.integer'),
      'external_oauth?': ExternalOAuthSchema,
      'global_rate_limit?': GlobalRateLimitSchema,
      'graphql?': GraphQLConfigSchema,
      'hmac_allowed_algorithms?': type('string[] | null'),
      'hmac_allowed_clock_skew?': type('number'),
      'id?': type('string'),
      'idp_client_id_mapping_disabled?': type('boolean'),
      'internal?': type('boolean'),
      'is_oas?': type('boolean'),
      'jwt_client_base_field?': type('string'),
      'jwt_default_policies?': type('string[] | null'),
      'jwt_expires_at_validation_skew?': type('number.integer >= 0'),
      'jwt_identity_base_field?': type('string'),
      'jwt_issued_at_validation_skew?': type('number.integer >= 0'),
      'jwt_not_before_validation_skew?': type('number.integer >= 0'),
      'jwt_policy_field_name?': type('string'),
      'jwt_scope_claim_name?': type('string'),
      'jwt_scope_to_policy_mapping?': type(type({ '[string]': 'string' })).or('null'),
      'jwt_signing_method?': type('string'),
      'jwt_skip_kid?': type('boolean'),
      'jwt_source?': type('string'),
      'listen_port?': type('number.integer'),
      'name?': type('string'),
      'notifications?': NotificationsManagerSchema,
      'oauth_meta?': type({
        'allowed_access_types?': 'string[] | null',
        'allowed_authorize_types?': 'string[] | null',
        'auth_login_redirect?': 'string',
      }),
      'openid_options?': OpenIDOptionsSchema,
      'org_id?': type('string'),
      'pinned_public_keys?': type(type({ '[string]': 'string' })).or('null'),
      'protocol?': type('string'),
      'proxy?': ProxyConfigSchema,
      'request_signing?': RequestSigningMetaSchema,
      'response_processors?': type(type(ResponseProcessorSchema).array()).or('null'),
      'scopes?': ScopesSchema,
      'session_lifetime?': type('number.integer'),
      'session_lifetime_respects_key_expiration?': type('boolean'),
      'session_provider?': SessionProviderMetaSchema,
      'slug?': type('string'),
      'strip_auth_data?': type('boolean'),
      'tag_headers?': type('string[] | null'),
      'tags?': type('string[] | null'),
      'tags_disabled?': type('boolean'),
      'upstream_certificates?': type(type({ '[string]': 'string' })).or('null'),
      'upstream_certificates_disabled?': type('boolean'),
      'uptime_tests?': UptimeTestsSchema,
      'use_basic_auth?': type('boolean'),
      'use_go_plugin_auth?': type('boolean'),
      'use_keyless?': type('boolean'),
      'use_mutual_tls_auth?': type('boolean'),
      'use_oauth2?': type('boolean'),
      'use_openid?': type('boolean'),
      'use_standard_auth?': type('boolean'),
      'version_data?': VersionDataSchema,
      'error_overrides?': type(type({ '[string]': type(ErrorOverrideSchema).array() })).or('null'),
      'error_overrides_disabled?': type('boolean'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykApisApiID = os
  .route({
    method: 'DELETE',
    path: '/tyk/apis/{apiID}',
    tags: ['APIs'],
    summary: 'Deleting an API definition with ID.',
    description:
      'Deleting an API definition will remove the file from the file store, the API definition will NOT be unloaded, a separate reload request will need to be made to disable the API endpoint.',
    successDescription: 'API deleted.',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisApiIDVersions = os
  .route({
    method: 'GET',
    path: '/tyk/apis/{apiID}/versions',
    tags: ['APIs'],
    summary: 'Listing versions of an API.',
    description: 'Listing versions of an API.',
    successDescription: 'API version metas.',
  })
  .input(
    type({
      apiID: type('string'),
      'searchText?': type('string'),
      'accessType?': type("'internal' | 'external'"),
    }),
  )
  .output(VersionMetasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisOas = os
  .route({
    method: 'GET',
    path: '/tyk/apis/oas',
    tags: ['Tyk OAS APIs'],
    summary: 'List all APIs in Tyk OAS API format.',
    description: 'List all APIs in Tyk OAS API format, from Tyk Gateway.',
    successDescription: 'List of API definitions in Tyk OAS format.',
  })
  .input(type({ 'mode?': type("'public'") }))
  .output(
    type(
      type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
        TykVendorExtensionSchema,
      ),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykApisOas = os
  .route({
    method: 'POST',
    path: '/tyk/apis/oas',
    tags: ['Tyk OAS APIs'],
    summary: 'Create an API with Tyk OAS format.',
    description: 'Create an API with Tyk OAS API format on the Tyk Gateway.',
    successDescription: 'API created.',
  })
  .input(
    type({
      'base_api_id?': type('string'),
      'base_api_version_name?': type('string'),
      'new_version_name?': type('string'),
      'set_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisOasApiID = os
  .route({
    method: 'GET',
    path: '/tyk/apis/oas/{apiID}',
    tags: ['Tyk OAS APIs'],
    summary: 'Get a Tyk OAS API definition.',
    description: 'Get Tyk OAS API definition using an API ID.',
  })
  .input(type({ apiID: type('string'), 'mode?': type("'public'") }))
  .output(
    type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
      TykVendorExtensionSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykApisOasApiID = os
  .route({
    method: 'PUT',
    path: '/tyk/apis/oas/{apiID}',
    tags: ['Tyk OAS APIs'],
    summary: 'Update a Tyk OAS API definition.',
    description:
      'Updating an API definition uses the same signature an object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\n\n      Updating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
    successDescription: 'API updated',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykApisOasApiID = os
  .route({
    method: 'DELETE',
    path: '/tyk/apis/oas/{apiID}',
    tags: ['Tyk OAS APIs'],
    summary: 'Deleting a Tyk OAS API.',
    description:
      'Deleting an API definition will remove the file from the file store, the API definition will not be unloaded, a separate reload request will need to be made to disable the API endpoint.',
    successDescription: 'API deleted',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTykApisOasApiID = os
  .route({
    method: 'PATCH',
    path: '/tyk/apis/oas/{apiID}',
    tags: ['Tyk OAS APIs'],
    summary: 'Patch API in Tyk OAS format.',
    description:
      'You can use this endpoint to update Tyk OAS part of the Tyk API definition.\nThis endpoint allows you to configure Tyk OAS extension based on query params provided(similar to import).',
    successDescription: 'API patched.',
  })
  .input(
    type({
      apiID: type('string'),
      'upstreamURL?': type('string'),
      'listenPath?': type('string'),
      'customDomain?': type('string'),
      'allowList?': BooleanQueryParamSchema,
      'validateRequest?': BooleanQueryParamSchema,
      'mockResponse?': BooleanQueryParamSchema,
      'authentication?': BooleanQueryParamSchema,
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisOasApiIDExport = os
  .route({
    method: 'GET',
    path: '/tyk/apis/oas/{apiID}/export',
    tags: ['Tyk OAS APIs'],
    summary: 'Download a Tyk OAS format API.',
    description:
      'Use the mode query parameter to specify if you want the x-tyk-api-gateway stripped out.',
    successDescription: 'Exported API definition file',
  })
  .input(type({ apiID: type('string'), 'mode?': type("'public'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisOasApiIDVersions = os
  .route({
    method: 'GET',
    path: '/tyk/apis/oas/{apiID}/versions',
    tags: ['Tyk OAS APIs'],
    summary: 'Listing versions of a Tyk OAS API.',
    description: 'Listing versions of a Tyk OAS API.',
    successDescription: 'API version metas.',
  })
  .input(
    type({
      apiID: type('string'),
      'searchText?': type('string'),
      'accessType?': type("'internal' | 'external'"),
    }),
  )
  .output(VersionMetasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykApisOasExport = os
  .route({
    method: 'GET',
    path: '/tyk/apis/oas/export',
    tags: ['Tyk OAS APIs'],
    summary: 'Download all Tyk OAS format APIs.',
    description: 'Download all Tyk OAS format APIs, from the Gateway.',
    successDescription: 'Get a list of Tyk OAS APIs definitions.',
  })
  .input(type({ 'mode?': type("'public'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykApisOasImport = os
  .route({
    method: 'POST',
    path: '/tyk/apis/oas/import',
    tags: ['Tyk OAS APIs'],
    summary: 'Import an API in Tyk OAS format.',
    description:
      'Import an Tyk OAS format API without x-tyk-gateway.\n For use with an existing Tyk OAS API that you want to expose via your Tyk Gateway.',
    successDescription: 'API imported.',
  })
  .input(
    type({
      'upstreamURL?': type('string'),
      'listenPath?': type('string'),
      'customDomain?': type('string'),
      'allowList?': BooleanQueryParamSchema,
      'validateRequest?': BooleanQueryParamSchema,
      'mockResponse?': BooleanQueryParamSchema,
      'authentication?': BooleanQueryParamSchema,
      'base_api_id?': type('string'),
      'base_api_version_name?': type('string'),
      'new_version_name?': type('string'),
      'set_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      openapi: type('string').and(/^3\.0\.\d(-.+)?$/),
      info: Info,
      'externalDocs?': ExternalDocumentation,
      'servers?': type(Server).array(),
      'security?': type(SecurityRequirement).array(),
      'tags?': type(Tag)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      paths: Paths,
      'components?': Components,
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykMcps = os
  .route({
    method: 'GET',
    path: '/tyk/mcps',
    tags: ['MCP Proxies'],
    summary: 'List MCP Proxy definitions.',
    description:
      'List all MCP Proxy definitions on this Tyk Gateway. Each entry is a Tyk OAS document whose Tyk Vendor Extension extension marks it as an MCP Proxy definition.',
    successDescription: 'List of MCP Proxy definitions.',
  })
  .output(
    type(
      type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
        TykVendorExtensionSchema,
      ),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykMcps = os
  .route({
    method: 'POST',
    path: '/tyk/mcps',
    tags: ['MCP Proxies'],
    summary: 'Create an MCP Proxy definition.',
    description:
      'Create an MCP Proxy definition from a Tyk OAS document. The payload must\ncontain the Tyk Vendor Extension (`x-tyk-api-gateway`) extension with MCP configuration and is\nvalidated against the MCP JSON schema (`/tyk/schema?type=mcp`) before being\nstored. The Gateway must be reloaded (`POST /tyk/reload`) for the new MCP\nProxy definition to take effect.\n\nWhen `dryRun=true`, the definition is validated and returned without being\npersisted, written to disk, versioned, or reloaded. When `expand=true` is\nalso supplied for an internal REST-as-MCP proxy target such as\n`tyk://orders-rest/mcp`, the response includes the full derived\n`x-tyk-mcp-server.primitives` catalogue with selected tools marked\n`allow: true` and unselected tools marked `allow: false`. `expand=true`\nhas no effect for remote MCP proxy upstreams.\n',
    successDescription: 'MCP Proxy definition created, or validated dry-run OAS returned.',
  })
  .input(
    type({
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(ApiModifyKeySuccessSchema).or(
      type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
        TykVendorExtensionSchema,
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykMcpsApiID = os
  .route({
    method: 'GET',
    path: '/tyk/mcps/{apiID}',
    tags: ['MCP Proxies'],
    summary: 'Get an MCP Proxy definition.',
    description:
      'Retrieve a single MCP Proxy definition by its ID. When `expand=true` is supplied for an internal REST-as-MCP proxy target, the response includes the full derived `x-tyk-mcp-server.primitives` catalogue with selected and unselected tools marked by `allow`. Normal reads return the stored definition exactly. `expand=true` has no effect for remote MCP proxy upstreams.',
    successDescription: 'The MCP Proxy definition.',
  })
  .input(
    type({
      apiID: type('string'),
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
      TykVendorExtensionSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykMcpsApiID = os
  .route({
    method: 'PUT',
    path: '/tyk/mcps/{apiID}',
    tags: ['MCP Proxies'],
    summary: 'Update an MCP Proxy definition.',
    description:
      'Update an existing MCP Proxy definition. Body is validated against the MCP JSON schema. A Gateway reload is required for changes to take effect.',
    successDescription: 'MCP Proxy definition updated.',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykMcpsApiID = os
  .route({
    method: 'DELETE',
    path: '/tyk/mcps/{apiID}',
    tags: ['MCP Proxies'],
    summary: 'Delete an MCP Proxy definition.',
    description:
      'Delete an MCP Proxy definition. A Gateway reload is required to unload the proxy from the running Gateway.',
    successDescription: 'MCP Proxy definition deleted.',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykCacheApiID = os
  .route({
    method: 'DELETE',
    path: '/tyk/cache/{apiID}',
    tags: ['Cache Invalidation'],
    summary: 'Invalidate cache.',
    description: 'Invalidate cache for the given API.',
    successDescription: 'Cache invalidated.',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykCacheJwksApiID = os
  .route({
    method: 'DELETE',
    path: '/tyk/cache/jwks/{apiID}',
    tags: ['JWK cache invalidation'],
    summary: 'Invalidate cache for given API ID.',
    description: 'Invalidate JWK cache for the given API.',
    successDescription: 'Cache invalidated.',
  })
  .input(type({ apiID: type('string') }))
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykCacheJwks = os
  .route({
    method: 'DELETE',
    path: '/tyk/cache/jwks',
    tags: ['JWK cache invalidation'],
    summary: 'Invalidate JWK cache for all APIs',
    description: 'Invalidate JWK cache for all APIs.',
    successDescription: 'Cache invalidated.',
  })
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykCerts = os
  .route({
    method: 'GET',
    path: '/tyk/certs',
    tags: ['Certs'],
    summary: 'List certificates.',
    description: 'List all certificates in the Tyk Gateway.',
  })
  .input(type({ 'org_id?': type('string'), 'mode?': type("'detailed'") }))
  .output(type(APIAllCertificateBasicsSchema).or(APIAllCertificatesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykCerts = os
  .route({
    method: 'POST',
    path: '/tyk/certs',
    tags: ['Certs'],
    summary: 'Add a certificate.',
    description: 'Add a certificate to the Tyk Gateway.',
    successDescription: 'New certificate added.',
  })
  .input(type({ 'org_id?': type('string') }))
  .output(APICertificateStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykCertsCertID = os
  .route({
    method: 'GET',
    path: '/tyk/certs/{certID}',
    tags: ['Certs'],
    summary:
      'Return one certificate or list multiple certificates in the Tyk Gateway given a comma separated list of cert IDs.',
    description:
      'Note that the certID path parameter can take a list of certIDs separated with commas (e.g /tyk/certs/certIDOne,certIDTwo).\n If you send a single certID it will return a single CertificateMeta object otherwise if you send more than two certIDs is will return an array of certificateMeta objects.',
  })
  .input(type({ certID: type('string') }))
  .output(
    type(CertsCertificateMetaSchema).or(type(type(CertsCertificateMetaSchema).array()).or('null')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykCertsCertID = os
  .route({
    method: 'DELETE',
    path: '/tyk/certs/{certID}',
    tags: ['Certs'],
    summary: 'Delete certificate.',
    description: 'Delete certificate by ID.',
    successDescription: 'Deleted certificate.',
  })
  .input(type({ certID: type('string'), 'org_id?': type('string') }))
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykDebug = os
  .route({
    method: 'POST',
    path: '/tyk/debug',
    tags: ['Debug'],
    summary: 'Test a Tyk Classic or Tyk OAS API definition.',
    description:
      'Used to test API definition by sending sample request and analysing output of both response and logs.',
    successDescription: 'Success tracing request.',
  })
  .input(TraceRequestSchema)
  .output(TraceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykKeys = os
  .route({
    method: 'GET',
    path: '/tyk/keys',
    tags: ['Keys'],
    summary: 'List keys.',
    description: 'List all the API keys.',
    successDescription: 'List of all API keys.',
  })
  .output(ApiAllKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykKeys = os
  .route({
    method: 'POST',
    path: '/tyk/keys',
    tags: ['Keys'],
    summary: 'Create a key.',
    description:
      'Tyk will generate the access token based on the OrgID specified in the API Definition and a random UUID. This ensures that keys can be owned by different API Owners should segmentation be needed at an organisational level.\n <br/><br/>\n  API keys without access_rights data will be written to all APIs on the system (this also means that they will be created across all SessionHandlers and StorageHandlers, it is recommended to always embed access_rights data in a key to ensure that only targeted APIs and their back-ends are written to.',
    successDescription: 'New key added.',
  })
  .input(
    type({
      'hashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'alias?': type('string'),
      'allowance?': type('number'),
      'apply_policies?': type('string[] | null'),
      'apply_policy_id?': type('string').describe(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      'basic_auth_data?': BasicAuthDataSchema,
      'certificate?': type('string'),
      'data_expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detail_recording?': type('boolean').describe(
        'deprecated use enable_detailed_recording going forward instead',
      ),
      'enable_detailed_recording?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hmac_enabled?': type('boolean'),
      'hmac_string?': type('string'),
      'id_extractor_deadline?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_inactive?': type('boolean'),
      'jwt_data?': JWTDataSchema,
      'last_check?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'monitor?': MonitorSchema,
      'oauth_client_id?': type('string'),
      'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': type('string'),
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_remaining?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renews?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'rsa_certificate_id?': type('string'),
      'session_lifetime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykKeysKeyID = os
  .route({
    method: 'GET',
    path: '/tyk/keys/{keyID}',
    tags: ['Keys'],
    summary: 'Get a key with ID.',
    description:
      'Get session info about the specified key. Should return up to date rate limit and quota usage numbers.',
    successDescription: 'Key fetched.',
  })
  .input(
    type({
      keyID: type('string'),
      'hashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SessionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykKeysKeyID = os
  .route({
    method: 'POST',
    path: '/tyk/keys/{keyID}',
    tags: ['Keys'],
    summary: 'Create custom key / Import key',
    description:
      'You can use this endpoint to import existing keys into Tyk or to create a new custom key.',
    successDescription: 'New custom key added.',
  })
  .input(
    type({
      keyID: type('string'),
      'suppress_reset?': type("'1'"),
      'hashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'alias?': type('string'),
      'allowance?': type('number'),
      'apply_policies?': type('string[] | null'),
      'apply_policy_id?': type('string').describe(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      'basic_auth_data?': BasicAuthDataSchema,
      'certificate?': type('string'),
      'data_expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detail_recording?': type('boolean').describe(
        'deprecated use enable_detailed_recording going forward instead',
      ),
      'enable_detailed_recording?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hmac_enabled?': type('boolean'),
      'hmac_string?': type('string'),
      'id_extractor_deadline?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_inactive?': type('boolean'),
      'jwt_data?': JWTDataSchema,
      'last_check?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'monitor?': MonitorSchema,
      'oauth_client_id?': type('string'),
      'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': type('string'),
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_remaining?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renews?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'rsa_certificate_id?': type('string'),
      'session_lifetime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykKeysKeyID = os
  .route({
    method: 'PUT',
    path: '/tyk/keys/{keyID}',
    tags: ['Keys'],
    summary: 'Update key.',
    description:
      ' You can also manually add keys to Tyk using your own key-generation algorithm. It is recommended that when using this approach to ensure that the OrgID being used in the API Definition and the key data is blank so that Tyk does not try to prepend or manage the key in any way.',
    successDescription: 'Key updated.',
  })
  .input(
    type({
      keyID: type('string'),
      'suppress_reset?': type("'1'"),
      'hashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'alias?': type('string'),
      'allowance?': type('number'),
      'apply_policies?': type('string[] | null'),
      'apply_policy_id?': type('string').describe(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      'basic_auth_data?': BasicAuthDataSchema,
      'certificate?': type('string'),
      'data_expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detail_recording?': type('boolean').describe(
        'deprecated use enable_detailed_recording going forward instead',
      ),
      'enable_detailed_recording?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hmac_enabled?': type('boolean'),
      'hmac_string?': type('string'),
      'id_extractor_deadline?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_inactive?': type('boolean'),
      'jwt_data?': JWTDataSchema,
      'last_check?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'monitor?': MonitorSchema,
      'oauth_client_id?': type('string'),
      'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': type('string'),
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_remaining?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renews?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'rsa_certificate_id?': type('string'),
      'session_lifetime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykKeysKeyID = os
  .route({
    method: 'DELETE',
    path: '/tyk/keys/{keyID}',
    tags: ['Keys'],
    summary: 'Delete a key.',
    description:
      'Deleting a key will remove it permanently from the system, however analytics relating to that key will still be available.',
    successDescription: 'Key deleted.',
  })
  .input(
    type({
      keyID: type('string'),
      'hashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykKeysCreate = os
  .route({
    method: 'POST',
    path: '/tyk/keys/create',
    tags: ['Keys'],
    summary: 'Create a key.',
    description: 'Create a key.',
    successDescription: 'Key created.',
  })
  .input(SessionStateSchema)
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykKeysPolicyKeyID = os
  .route({
    method: 'POST',
    path: '/tyk/keys/policy/{keyID}',
    tags: ['Keys'],
    summary: 'Set policies for a hashed key.',
    description: 'This will set policies to a hashed key.',
    successDescription: 'Updated hashed key.',
  })
  .input(
    type({
      keyID: type('string'),
      'apply_policies?': type('string[] | null'),
      'policy?': type('string'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykKeysPreview = os
  .route({
    method: 'POST',
    path: '/tyk/keys/preview',
    tags: ['Keys'],
    summary: 'This will validate a key definition.',
    description:
      'This will check if the body of a key definition is valid. And return a response with how the key would look like if you were to create it.',
    successDescription: 'Key definition is valid.',
  })
  .input(SessionStateSchema)
  .output(SessionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOauthClientsApiID = os
  .route({
    method: 'GET',
    path: '/tyk/oauth/clients/{apiID}',
    tags: ['OAuth'],
    summary: 'List oAuth clients',
    description: 'OAuth Clients are organised by API ID, and therefore are queried as such.',
    successDescription: 'Get OAuth client details or a list of OAuth clients',
  })
  .input(type({ apiID: type('string') }))
  .output(type(NewClientRequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOauthClientsApiIDKeyName = os
  .route({
    method: 'GET',
    path: '/tyk/oauth/clients/{apiID}/{keyName}',
    tags: ['OAuth'],
    summary: 'Get OAuth client',
    description: 'Get OAuth client details tied to an api',
    successDescription: 'OAuth client details',
  })
  .input(type({ apiID: type('string'), keyName: type('string') }))
  .output(NewClientRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykOauthClientsApiIDKeyName = os
  .route({
    method: 'PUT',
    path: '/tyk/oauth/clients/{apiID}/{keyName}',
    tags: ['OAuth'],
    summary: 'Update OAuth metadata,redirecturi,description and Policy ID',
    description:
      'Allows you to update the metadata,redirecturi,description and Policy ID for an OAuth client.',
    successDescription: 'OAuth client updated',
  })
  .input(
    type({
      apiID: type('string'),
      keyName: type('string'),
      'api_id?': type('string'),
      'client_id?': type('string'),
      'description?': type('string'),
      'meta_data?': type(type({ '[string]': 'string' })).or('null'),
      'policy_id?': type('string'),
      'redirect_uri?': type('string'),
      'secret?': type('string'),
    }),
  )
  .output(NewClientRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykOauthClientsApiIDKeyName = os
  .route({
    method: 'DELETE',
    path: '/tyk/oauth/clients/{apiID}/{keyName}',
    tags: ['OAuth'],
    summary: 'Delete OAuth client',
    description:
      'Please note that tokens issued with the client ID will still be valid until they expire.',
    successDescription: 'OAuth client deleted',
  })
  .input(type({ apiID: type('string'), keyName: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykOauthClientsApiIDKeyNameRotate = os
  .route({
    method: 'PUT',
    path: '/tyk/oauth/clients/{apiID}/{keyName}/rotate',
    tags: ['OAuth'],
    summary: 'Rotate the oath client secret',
    description: 'Generate a new secret',
    successDescription: 'New secret has been created',
  })
  .input(type({ apiID: type('string'), keyName: type('string') }))
  .output(NewClientRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOauthClientsApiIDKeyNameTokens = os
  .route({
    method: 'GET',
    path: '/tyk/oauth/clients/{apiID}/{keyName}/tokens',
    tags: ['OAuth'],
    summary: 'List tokens for a provided API ID and OAuth-client ID',
    description:
      'This endpoint allows you to retrieve a list of all current tokens and their expiry date for a provided API ID and OAuth-client ID .If page query parameter is sent the tokens will be paginated. This endpoint will work only for newly created tokens.\n        <br/>\n        <br/>\n        You can control how long you want to store expired tokens in this list using `oauth_token_expired_retain_period` gateway option, which specifies retain period for expired tokens stored in Redis. By default expired token not get removed. See <a href="https://tyk.io/docs/configure/tyk-gateway-configuration-options/#a-name-oauth-token-expired-retain-period-a-oauth-token-expired-retain-period" target="_blank">here</a> for more details.',
    successDescription: 'Tokens returned successfully.',
  })
  .input(
    type({
      apiID: type('string'),
      keyName: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(PaginatedOAuthClientTokensSchema).or(
      type(type(OAuthClientTokenSchema).array()).or('null'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOauthClientsApisAppID = os
  .route({
    method: 'GET',
    path: '/tyk/oauth/clients/apis/{appID}',
    tags: ['OAuth'],
    summary: 'Get API IDs for APIS that use the specified client_id(appID) for OAuth',
    description:
      'Get all API IDs for APIs that have use_oauth2 enabled and use the client_id (appID) specified in the path parameter for OAuth2. You can use the org_id query parameter to specify from which organization you want the API IDs to be returned. To return APIs from all organizations, send org_id as an empty string.',
    successDescription: 'Return an array of apis ids',
  })
  .input(type({ appID: type('string'), 'orgID?': type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykOauthClientsCreate = os
  .route({
    method: 'POST',
    path: '/tyk/oauth/clients/create',
    tags: ['OAuth'],
    summary: 'Create new OAuth client',
    description:
      "Any OAuth keys must be generated with the help of a client ID. These need to be pre-registered with Tyk before they can be used (in a similar vein to how you would register your app with Twitter before attempting to ask user permissions using their API).\n        <br/><br/>\n        <h3>Creating OAuth clients with Access to Multiple APIs</h3>\n        New from Tyk Gateway 2.6.0 is the ability to create OAuth clients with access to more than one API. If you provide the api_id it works the same as in previous releases. If you don't provide the api_id the request uses policy access rights and enumerates APIs from their setting in the newly created OAuth-client.\n",
    successDescription: 'Client created',
  })
  .input(NewClientRequestSchema)
  .output(NewClientRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykOauthRefreshKeyName = os
  .route({
    method: 'DELETE',
    path: '/tyk/oauth/refresh/{keyName}',
    tags: ['OAuth'],
    summary: 'Invalidate OAuth refresh token',
    description:
      'It is possible to invalidate refresh tokens in order to manage OAuth client access more robustly.',
    successDescription: 'Deleted',
  })
  .input(type({ keyName: type('string'), api_id: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykOauthRevoke = os
  .route({
    method: 'POST',
    path: '/tyk/oauth/revoke',
    tags: ['OAuth'],
    summary: 'revoke token',
    description: 'revoke a single token',
    successDescription: 'token revoked',
  })
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykOauthRevokeAll = os
  .route({
    method: 'POST',
    path: '/tyk/oauth/revoke_all',
    tags: ['OAuth'],
    summary: "Revoke all client's tokens",
    description: 'Revoke all the tokens for a given oauth client',
    successDescription: 'tokens revoked',
  })
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykOauthTokens = os
  .route({
    method: 'DELETE',
    path: '/tyk/oauth/tokens',
    tags: ['OAuth'],
    summary: 'Purge lapsed OAuth tokens',
    description: 'Purge all lapsed OAuth token',
    successDescription: 'lapsed tokens purged successfully',
  })
  .input(type({ scope: type("'lapsed'") }))
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOrgKeys = os
  .route({
    method: 'GET',
    path: '/tyk/org/keys',
    tags: ['Organisation Quotas'],
    summary: 'List Organisation Keys',
    description:
      "You can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set 'rate' or 'per' to zero, or don't add them to your request.",
    successDescription: 'List of all org keys',
  })
  .input(type({ 'filter?': type('string') }))
  .output(ApiAllKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykOrgKeysKeyID = os
  .route({
    method: 'GET',
    path: '/tyk/org/keys/{keyID}',
    tags: ['Organisation Quotas'],
    summary: 'Get an Organisation Key',
    description:
      'Get session info about specified organisation key. Should return up to date rate limit and quota usage numbers.',
  })
  .input(type({ keyID: type('string'), 'orgID?': type('string') }))
  .output(
    type({
      'access_rights?': type(
        type({
          '[string]': type({
            'allowed_urls?': type(
              type(type({ 'methods?': 'string[] | null', 'url?': 'string' })).array(),
            ).or('null'),
            'api_id?': 'string',
            'api_name?': 'string',
            'limit?': type({
              'per?': 'number.integer',
              'quota_max?': 'number.integer',
              'quota_remaining?': 'number.integer',
              'quota_renewal_rate?': 'number.integer',
              'rate?': 'number.integer',
              'throttle_interval?': 'number.integer',
              'throttle_retry_limit?': 'number.integer',
            }),
            'versions?': 'string[] | null',
          }),
        }),
      ).or('null'),
      'alias?': 'string',
      'allowance?': 'number.integer',
      'apply_policies?': 'string[] | null',
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detailed_recording?': 'boolean',
      'last_updated?': 'string',
      'meta_data?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': 'string',
      'per?': 'number.integer',
      'quota_max?': 'number.integer',
      'quota_renewal_rate?': 'number.integer',
      'quota_renews?': 'number.integer',
      'rate?': 'number.integer',
      'tags?': 'string[] | null',
      'throttle_interval?': 'number.integer',
      'throttle_retry_limit?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykOrgKeysKeyID = os
  .route({
    method: 'POST',
    path: '/tyk/org/keys/{keyID}',
    tags: ['Organisation Quotas'],
    summary: 'Create an organisation key',
    description:
      'This work similar to Keys API except that Key ID is always equals Organisation ID',
  })
  .input(
    type({
      keyID: type('string'),
      'reset_quota?': type("'1'"),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'alias?': type('string'),
      'allowance?': type('number'),
      'apply_policies?': type('string[] | null'),
      'apply_policy_id?': type('string').describe(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      'basic_auth_data?': BasicAuthDataSchema,
      'certificate?': type('string'),
      'data_expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detail_recording?': type('boolean').describe(
        'deprecated use enable_detailed_recording going forward instead',
      ),
      'enable_detailed_recording?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hmac_enabled?': type('boolean'),
      'hmac_string?': type('string'),
      'id_extractor_deadline?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_inactive?': type('boolean'),
      'jwt_data?': JWTDataSchema,
      'last_check?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'monitor?': MonitorSchema,
      'oauth_client_id?': type('string'),
      'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': type('string'),
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_remaining?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renews?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'rsa_certificate_id?': type('string'),
      'session_lifetime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykOrgKeysKeyID = os
  .route({
    method: 'PUT',
    path: '/tyk/org/keys/{keyID}',
    tags: ['Organisation Quotas'],
    summary: 'Update Organisation Key',
    description:
      "This work similar to Keys API except that Key ID is always equals Organisation ID\n\nFor Gateway v2.6.0 onwards, you can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set `rate` or `per` to zero, or don't add them to your request.",
  })
  .input(
    type({
      keyID: type('string'),
      'reset_quota?': type("'1'"),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'alias?': type('string'),
      'allowance?': type('number'),
      'apply_policies?': type('string[] | null'),
      'apply_policy_id?': type('string').describe(
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      ),
      'basic_auth_data?': BasicAuthDataSchema,
      'certificate?': type('string'),
      'data_expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'date_created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enable_detail_recording?': type('boolean').describe(
        'deprecated use enable_detailed_recording going forward instead',
      ),
      'enable_detailed_recording?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'expires?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'hmac_enabled?': type('boolean'),
      'hmac_string?': type('string'),
      'id_extractor_deadline?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'is_inactive?': type('boolean'),
      'jwt_data?': JWTDataSchema,
      'last_check?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'monitor?': MonitorSchema,
      'oauth_client_id?': type('string'),
      'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
      'org_id?': type('string'),
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_remaining?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renews?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'rsa_certificate_id?': type('string'),
      'session_lifetime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykOrgKeysKeyID = os
  .route({
    method: 'DELETE',
    path: '/tyk/org/keys/{keyID}',
    tags: ['Organisation Quotas'],
    summary: 'Delete Key',
    description:
      'Deleting a key will remove all limits from organisation. It does not affects regular keys created within organisation.',
  })
  .input(type({ keyID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykPolicies = os
  .route({
    method: 'GET',
    path: '/tyk/policies',
    tags: ['Policies'],
    summary: 'List policies.',
    description: 'Retrieve all the policies in your Tyk instance. Returns an array policies.',
    successDescription: 'List of all policies.',
  })
  .output(type(PolicySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTykPolicies = os
  .route({
    method: 'POST',
    path: '/tyk/policies',
    tags: ['Policies'],
    summary: 'Create a policy.',
    description: 'Create a policy in your Tyk Instance.',
    successDescription: 'Policy created.',
  })
  .input(PolicySchema)
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykPoliciesPolID = os
  .route({
    method: 'GET',
    path: '/tyk/policies/{polID}',
    tags: ['Policies'],
    summary: 'Get a policy.',
    description: 'You can retrieve details of a single policy by ID in your Tyk instance.',
    successDescription: 'Get details of a single policy.',
  })
  .input(type({ polID: type('string') }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTykPoliciesPolID = os
  .route({
    method: 'PUT',
    path: '/tyk/policies/{polID}',
    tags: ['Policies'],
    summary: 'Update a policy.',
    description: 'You can update a Policy in your Tyk Instance by ID.',
    successDescription: 'Policy updated',
  })
  .input(
    type({
      polID: type('string'),
      '_id?': type('string'),
      'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
      'active?': type('boolean'),
      'enable_http_signature_validation?': type('boolean'),
      'graphql_access_rights?': type(type({ '[string]': GraphAccessDefinitionSchema })).or('null'),
      'hmac_enabled?': type('boolean'),
      'id?': type('string'),
      'is_inactive?': type('boolean'),
      'key_expires_in?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': type('string'),
      'max_query_depth?': type('number.integer'),
      'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
      'name?': type('string'),
      'org_id?': type('string'),
      'partitions?': PolicyPartitionsSchema,
      'per?': type('number'),
      'post_expiry_action?': type("'retain' | 'delete'").describe(
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      ),
      'post_expiry_grace_period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        ),
      'quota_max?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'quota_renewal_rate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rate?': type('number'),
      'smoothing?': RateLimitSmoothingSchema,
      'tags?': type('string[] | null'),
      'throttle_interval?': type('number'),
      'throttle_retry_limit?': type('number.integer'),
    }),
  )
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTykPoliciesPolID = os
  .route({
    method: 'DELETE',
    path: '/tyk/policies/{polID}',
    tags: ['Policies'],
    summary: 'Delete a policy.',
    description: 'Delete a policy by ID in your Tyk instance.',
    successDescription: 'Deleted policy by ID',
  })
  .input(type({ polID: type('string') }))
  .output(ApiModifyKeySuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykReload = os
  .route({
    method: 'GET',
    path: '/tyk/reload',
    tags: ['Hot Reload'],
    summary: 'Hot-reload a single node.',
    description:
      'Tyk is capable of reloading configurations without having to stop serving requests. This means that API configurations can be added at runtime, or even modified at runtime and those rules applied immediately without any downtime.',
    successDescription: 'Reload gateway.',
  })
  .input(
    type({
      'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykReloadGroup = os
  .route({
    method: 'GET',
    path: '/tyk/reload/group',
    tags: ['Hot Reload'],
    summary: 'Hot-reload a group of Tyk nodes.',
    description:
      'To reload a whole group of Tyk nodes (without using the Dashboard or host manager). You can send an API request to a single node, this node will then send a notification through the pub/sub infrastructure to all other listening nodes (including the host manager if it is being used to manage Nginx) which will then trigger a global reload.',
    successDescription: 'Reload the Tyk Gateway.',
  })
  .output(ApiStatusMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTykSchema = os
  .route({
    method: 'GET',
    path: '/tyk/schema',
    tags: ['Schema'],
    summary: 'Get OAS schema.',
    description: 'Get OAS schema definition using a version.',
    successDescription: 'OAS schema response.',
  })
  .input(type({ 'oasVersion?': type('string') }))
  .output(OASSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
