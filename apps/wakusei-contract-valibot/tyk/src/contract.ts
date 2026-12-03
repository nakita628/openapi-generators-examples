import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  BatchReplyUnitSchema,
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
  HealthCheckResponseSchema,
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
  RequestDefinitionSchema,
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
} from './components'

export const contract = {
  getHello: oc
    .route({
      method: 'GET',
      path: '/hello',
      tags: ['Health Checking'],
      summary: 'Check the health of the Tyk Gateway.',
      description:
        'From v2.7.5 you can now rename the `/hello`  endpoint by using the `health_check_endpoint_name` option.',
      successDescription: 'Success.',
    })
    .output(HealthCheckResponseSchema),
  getReady: oc
    .route({
      method: 'GET',
      path: '/ready',
      tags: ['Health Checking'],
      summary: 'Check if the Tyk Gateway is ready to serve requests.',
      description:
        'The `/ready` endpoint is used for readiness checks and can be renamed using the `readiness_check_endpoint_name` configuration option.',
      successDescription: 'Success.',
    })
    .output(HealthCheckResponseSchema),
  getTykApis: oc
    .route({
      method: 'GET',
      path: '/tyk/apis',
      tags: ['APIs'],
      summary: 'Get list of apis',
      description: 'List APIs from Tyk Gateway',
      successDescription: 'List of API definitions.',
    })
    .output(v.array(APIDefinitionSchema)),
  postTykApis: oc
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
      v.object({
        base_api_id: v.optional(v.string()),
        base_api_version_name: v.optional(v.string()),
        new_version_name: v.optional(v.string()),
        set_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        CORS: v.optional(CORSConfigSchema),
        active: v.optional(v.boolean()),
        allowed_ips: v.optional(v.nullable(v.array(v.string()))),
        analytics_plugin: v.optional(AnalyticsPluginConfigSchema),
        api_id: v.optional(v.string()),
        auth: v.optional(AuthConfigSchema),
        auth_configs: v.optional(v.nullable(v.record(v.string(), AuthConfigSchema))),
        auth_provider: v.optional(AuthProviderMetaSchema),
        base_identity_provided_by: v.optional(v.string()),
        basic_auth: v.optional(
          v.partial(
            v.object({
              body_password_regexp: v.string(),
              body_user_regexp: v.string(),
              cache_ttl: v.pipe(v.number(), v.integer()),
              disable_caching: v.boolean(),
              extract_from_body: v.boolean(),
            }),
          ),
        ),
        blacklisted_ips: v.optional(v.nullable(v.array(v.string()))),
        cache_options: v.optional(CacheOptionsSchema),
        certificate_pinning_disabled: v.optional(v.boolean()),
        certificates: v.optional(v.nullable(v.array(v.string()))),
        client_certificates: v.optional(v.nullable(v.array(v.string()))),
        config_data: v.optional(v.nullable(v.record(v.string(), v.any()))),
        config_data_disabled: v.optional(v.boolean()),
        custom_middleware: v.optional(MiddlewareSectionSchema),
        custom_middleware_bundle: v.optional(v.string()),
        custom_middleware_bundle_disabled: v.optional(v.boolean()),
        custom_plugin_auth_enabled: v.optional(v.boolean()),
        definition: v.optional(VersionDefinitionSchema),
        detailed_tracing: v.optional(v.boolean()),
        disable_quota: v.optional(v.boolean()),
        disable_rate_limit: v.optional(v.boolean()),
        do_not_track: v.optional(v.boolean()),
        domain: v.optional(v.string()),
        domain_disabled: v.optional(v.boolean()),
        dont_set_quota_on_create: v.optional(v.boolean()),
        enable_batch_request_support: v.optional(v.boolean()),
        enable_context_vars: v.optional(v.boolean()),
        enable_coprocess_auth: v.optional(v.boolean()),
        enable_detailed_recording: v.optional(v.boolean()),
        enable_ip_blacklisting: v.optional(v.boolean()),
        enable_ip_whitelisting: v.optional(v.boolean()),
        enable_jwt: v.optional(v.boolean()),
        enable_proxy_protocol: v.optional(v.boolean()),
        enable_signature_checking: v.optional(v.boolean()),
        event_handlers: v.optional(EventHandlerMetaConfigSchema),
        expiration: v.optional(v.string()),
        expire_analytics_after: v.optional(v.pipe(v.number(), v.integer())),
        external_oauth: v.optional(ExternalOAuthSchema),
        global_rate_limit: v.optional(GlobalRateLimitSchema),
        graphql: v.optional(GraphQLConfigSchema),
        hmac_allowed_algorithms: v.optional(v.nullable(v.array(v.string()))),
        hmac_allowed_clock_skew: v.optional(v.number()),
        id: v.optional(v.string()),
        idp_client_id_mapping_disabled: v.optional(v.boolean()),
        internal: v.optional(v.boolean()),
        is_oas: v.optional(v.boolean()),
        jwt_client_base_field: v.optional(v.string()),
        jwt_default_policies: v.optional(v.nullable(v.array(v.string()))),
        jwt_expires_at_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_identity_base_field: v.optional(v.string()),
        jwt_issued_at_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_not_before_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_policy_field_name: v.optional(v.string()),
        jwt_scope_claim_name: v.optional(v.string()),
        jwt_scope_to_policy_mapping: v.optional(v.nullable(v.record(v.string(), v.string()))),
        jwt_signing_method: v.optional(v.string()),
        jwt_skip_kid: v.optional(v.boolean()),
        jwt_source: v.optional(v.string()),
        listen_port: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        notifications: v.optional(NotificationsManagerSchema),
        oauth_meta: v.optional(
          v.partial(
            v.object({
              allowed_access_types: v.nullable(v.array(v.string())),
              allowed_authorize_types: v.nullable(v.array(v.string())),
              auth_login_redirect: v.string(),
            }),
          ),
        ),
        openid_options: v.optional(OpenIDOptionsSchema),
        org_id: v.optional(v.string()),
        pinned_public_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        protocol: v.optional(v.string()),
        proxy: v.optional(ProxyConfigSchema),
        request_signing: v.optional(RequestSigningMetaSchema),
        response_processors: v.optional(v.nullable(v.array(ResponseProcessorSchema))),
        scopes: v.optional(ScopesSchema),
        session_lifetime: v.optional(v.pipe(v.number(), v.integer())),
        session_lifetime_respects_key_expiration: v.optional(v.boolean()),
        session_provider: v.optional(SessionProviderMetaSchema),
        slug: v.optional(v.string()),
        strip_auth_data: v.optional(v.boolean()),
        tag_headers: v.optional(v.nullable(v.array(v.string()))),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['Default', 'v1']] })),
        ),
        tags_disabled: v.optional(v.boolean()),
        upstream_certificates: v.optional(v.nullable(v.record(v.string(), v.string()))),
        upstream_certificates_disabled: v.optional(v.boolean()),
        uptime_tests: v.optional(UptimeTestsSchema),
        use_basic_auth: v.optional(v.boolean()),
        use_go_plugin_auth: v.optional(v.boolean()),
        use_keyless: v.optional(v.boolean()),
        use_mutual_tls_auth: v.optional(v.boolean()),
        use_oauth2: v.optional(v.boolean()),
        use_openid: v.optional(v.boolean()),
        use_standard_auth: v.optional(v.boolean()),
        version_data: v.optional(VersionDataSchema),
        error_overrides: v.optional(v.nullable(v.record(v.string(), v.array(ErrorOverrideSchema)))),
        error_overrides_disabled: v.optional(v.boolean()),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  getTykApisApiID: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/{apiID}',
      tags: ['APIs'],
      summary: "Get API definition with it's ID.",
      description: 'Get API definition from Tyk Gateway.',
      successDescription: 'API definition.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(APIDefinitionSchema),
  putTykApisApiID: oc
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
      v.object({
        apiID: v.string(),
        CORS: v.optional(CORSConfigSchema),
        active: v.optional(v.boolean()),
        allowed_ips: v.optional(v.nullable(v.array(v.string()))),
        analytics_plugin: v.optional(AnalyticsPluginConfigSchema),
        api_id: v.optional(v.string()),
        auth: v.optional(AuthConfigSchema),
        auth_configs: v.optional(v.nullable(v.record(v.string(), AuthConfigSchema))),
        auth_provider: v.optional(AuthProviderMetaSchema),
        base_identity_provided_by: v.optional(v.string()),
        basic_auth: v.optional(
          v.partial(
            v.object({
              body_password_regexp: v.string(),
              body_user_regexp: v.string(),
              cache_ttl: v.pipe(v.number(), v.integer()),
              disable_caching: v.boolean(),
              extract_from_body: v.boolean(),
            }),
          ),
        ),
        blacklisted_ips: v.optional(v.nullable(v.array(v.string()))),
        cache_options: v.optional(CacheOptionsSchema),
        certificate_pinning_disabled: v.optional(v.boolean()),
        certificates: v.optional(v.nullable(v.array(v.string()))),
        client_certificates: v.optional(v.nullable(v.array(v.string()))),
        config_data: v.optional(v.nullable(v.record(v.string(), v.any()))),
        config_data_disabled: v.optional(v.boolean()),
        custom_middleware: v.optional(MiddlewareSectionSchema),
        custom_middleware_bundle: v.optional(v.string()),
        custom_middleware_bundle_disabled: v.optional(v.boolean()),
        custom_plugin_auth_enabled: v.optional(v.boolean()),
        definition: v.optional(VersionDefinitionSchema),
        detailed_tracing: v.optional(v.boolean()),
        disable_quota: v.optional(v.boolean()),
        disable_rate_limit: v.optional(v.boolean()),
        do_not_track: v.optional(v.boolean()),
        domain: v.optional(v.string()),
        domain_disabled: v.optional(v.boolean()),
        dont_set_quota_on_create: v.optional(v.boolean()),
        enable_batch_request_support: v.optional(v.boolean()),
        enable_context_vars: v.optional(v.boolean()),
        enable_coprocess_auth: v.optional(v.boolean()),
        enable_detailed_recording: v.optional(v.boolean()),
        enable_ip_blacklisting: v.optional(v.boolean()),
        enable_ip_whitelisting: v.optional(v.boolean()),
        enable_jwt: v.optional(v.boolean()),
        enable_proxy_protocol: v.optional(v.boolean()),
        enable_signature_checking: v.optional(v.boolean()),
        event_handlers: v.optional(EventHandlerMetaConfigSchema),
        expiration: v.optional(v.string()),
        expire_analytics_after: v.optional(v.pipe(v.number(), v.integer())),
        external_oauth: v.optional(ExternalOAuthSchema),
        global_rate_limit: v.optional(GlobalRateLimitSchema),
        graphql: v.optional(GraphQLConfigSchema),
        hmac_allowed_algorithms: v.optional(v.nullable(v.array(v.string()))),
        hmac_allowed_clock_skew: v.optional(v.number()),
        id: v.optional(v.string()),
        idp_client_id_mapping_disabled: v.optional(v.boolean()),
        internal: v.optional(v.boolean()),
        is_oas: v.optional(v.boolean()),
        jwt_client_base_field: v.optional(v.string()),
        jwt_default_policies: v.optional(v.nullable(v.array(v.string()))),
        jwt_expires_at_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_identity_base_field: v.optional(v.string()),
        jwt_issued_at_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_not_before_validation_skew: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        jwt_policy_field_name: v.optional(v.string()),
        jwt_scope_claim_name: v.optional(v.string()),
        jwt_scope_to_policy_mapping: v.optional(v.nullable(v.record(v.string(), v.string()))),
        jwt_signing_method: v.optional(v.string()),
        jwt_skip_kid: v.optional(v.boolean()),
        jwt_source: v.optional(v.string()),
        listen_port: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        notifications: v.optional(NotificationsManagerSchema),
        oauth_meta: v.optional(
          v.partial(
            v.object({
              allowed_access_types: v.nullable(v.array(v.string())),
              allowed_authorize_types: v.nullable(v.array(v.string())),
              auth_login_redirect: v.string(),
            }),
          ),
        ),
        openid_options: v.optional(OpenIDOptionsSchema),
        org_id: v.optional(v.string()),
        pinned_public_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        protocol: v.optional(v.string()),
        proxy: v.optional(ProxyConfigSchema),
        request_signing: v.optional(RequestSigningMetaSchema),
        response_processors: v.optional(v.nullable(v.array(ResponseProcessorSchema))),
        scopes: v.optional(ScopesSchema),
        session_lifetime: v.optional(v.pipe(v.number(), v.integer())),
        session_lifetime_respects_key_expiration: v.optional(v.boolean()),
        session_provider: v.optional(SessionProviderMetaSchema),
        slug: v.optional(v.string()),
        strip_auth_data: v.optional(v.boolean()),
        tag_headers: v.optional(v.nullable(v.array(v.string()))),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['Default', 'v1']] })),
        ),
        tags_disabled: v.optional(v.boolean()),
        upstream_certificates: v.optional(v.nullable(v.record(v.string(), v.string()))),
        upstream_certificates_disabled: v.optional(v.boolean()),
        uptime_tests: v.optional(UptimeTestsSchema),
        use_basic_auth: v.optional(v.boolean()),
        use_go_plugin_auth: v.optional(v.boolean()),
        use_keyless: v.optional(v.boolean()),
        use_mutual_tls_auth: v.optional(v.boolean()),
        use_oauth2: v.optional(v.boolean()),
        use_openid: v.optional(v.boolean()),
        use_standard_auth: v.optional(v.boolean()),
        version_data: v.optional(VersionDataSchema),
        error_overrides: v.optional(v.nullable(v.record(v.string(), v.array(ErrorOverrideSchema)))),
        error_overrides_disabled: v.optional(v.boolean()),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  deleteTykApisApiID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/apis/{apiID}',
      tags: ['APIs'],
      summary: 'Deleting an API definition with ID.',
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will NOT be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      successDescription: 'API deleted.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  getTykApisApiIDVersions: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/{apiID}/versions',
      tags: ['APIs'],
      summary: 'Listing versions of an API.',
      description: 'Listing versions of an API.',
      successDescription: 'API version metas.',
    })
    .input(
      v.object({
        apiID: v.string(),
        searchText: v.optional(v.string()),
        accessType: v.optional(v.picklist(['internal', 'external'])),
      }),
    )
    .output(VersionMetasSchema),
  getTykApisOas: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/oas',
      tags: ['Tyk OAS APIs'],
      summary: 'List all APIs in Tyk OAS API format.',
      description: 'List all APIs in Tyk OAS API format, from Tyk Gateway.',
      successDescription: 'List of API definitions in Tyk OAS format.',
    })
    .input(v.object({ mode: v.optional(v.literal('public')) }))
    .output(
      v.array(
        v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
  postTykApisOas: oc
    .route({
      method: 'POST',
      path: '/tyk/apis/oas',
      tags: ['Tyk OAS APIs'],
      summary: 'Create an API with Tyk OAS format.',
      description: 'Create an API with Tyk OAS API format on the Tyk Gateway.',
      successDescription: 'API created.',
    })
    .input(
      v.object({
        base_api_id: v.optional(v.string()),
        base_api_version_name: v.optional(v.string()),
        new_version_name: v.optional(v.string()),
        set_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  getTykApisOasApiID: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/oas/{apiID}',
      tags: ['Tyk OAS APIs'],
      summary: 'Get a Tyk OAS API definition.',
      description: 'Get Tyk OAS API definition using an API ID.',
    })
    .input(v.object({ apiID: v.string(), mode: v.optional(v.literal('public')) }))
    .output(
      v.intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
  putTykApisOasApiID: oc
    .route({
      method: 'PUT',
      path: '/tyk/apis/oas/{apiID}',
      tags: ['Tyk OAS APIs'],
      summary: 'Update a Tyk OAS API definition.',
      description:
        'Updating an API definition uses the same signature an object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\n\n      Updating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
      successDescription: 'API updated',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  deleteTykApisOasApiID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/apis/oas/{apiID}',
      tags: ['Tyk OAS APIs'],
      summary: 'Deleting a Tyk OAS API.',
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will not be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      successDescription: 'API deleted',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  patchTykApisOasApiID: oc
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
      v.object({
        apiID: v.string(),
        upstreamURL: v.optional(v.string()),
        listenPath: v.optional(v.string()),
        customDomain: v.optional(v.string()),
        allowList: v.optional(BooleanQueryParamSchema),
        validateRequest: v.optional(BooleanQueryParamSchema),
        mockResponse: v.optional(BooleanQueryParamSchema),
        authentication: v.optional(BooleanQueryParamSchema),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  getTykApisOasApiIDExport: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/oas/{apiID}/export',
      tags: ['Tyk OAS APIs'],
      summary: 'Download a Tyk OAS format API.',
      description:
        'Use the mode query parameter to specify if you want the x-tyk-api-gateway stripped out.',
      successDescription: 'Exported API definition file',
    })
    .input(v.object({ apiID: v.string(), mode: v.optional(v.literal('public')) })),
  getTykApisOasApiIDVersions: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/oas/{apiID}/versions',
      tags: ['Tyk OAS APIs'],
      summary: 'Listing versions of a Tyk OAS API.',
      description: 'Listing versions of a Tyk OAS API.',
      successDescription: 'API version metas.',
    })
    .input(
      v.object({
        apiID: v.string(),
        searchText: v.optional(v.string()),
        accessType: v.optional(v.picklist(['internal', 'external'])),
      }),
    )
    .output(VersionMetasSchema),
  getTykApisOasExport: oc
    .route({
      method: 'GET',
      path: '/tyk/apis/oas/export',
      tags: ['Tyk OAS APIs'],
      summary: 'Download all Tyk OAS format APIs.',
      description: 'Download all Tyk OAS format APIs, from the Gateway.',
      successDescription: 'Get a list of Tyk OAS APIs definitions.',
    })
    .input(v.object({ mode: v.optional(v.literal('public')) })),
  postTykApisOasImport: oc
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
      v.object({
        upstreamURL: v.optional(v.string()),
        listenPath: v.optional(v.string()),
        customDomain: v.optional(v.string()),
        allowList: v.optional(BooleanQueryParamSchema),
        validateRequest: v.optional(BooleanQueryParamSchema),
        mockResponse: v.optional(BooleanQueryParamSchema),
        authentication: v.optional(BooleanQueryParamSchema),
        base_api_id: v.optional(v.string()),
        base_api_version_name: v.optional(v.string()),
        new_version_name: v.optional(v.string()),
        set_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        openapi: v.pipe(v.string(), v.regex(/^3\.0\.\d(-.+)?$/)),
        info: v.lazy(() => Info),
        externalDocs: v.optional(v.lazy(() => ExternalDocumentation)),
        servers: v.optional(v.array(v.lazy(() => Server))),
        security: v.optional(v.array(v.lazy(() => SecurityRequirement))),
        tags: v.optional(
          v.pipe(
            v.array(v.lazy(() => Tag)),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        paths: v.lazy(() => Paths),
        components: v.optional(v.lazy(() => Components)),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  getTykMcps: oc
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
      v.array(
        v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
  postTykMcps: oc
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
      v.object({
        dryRun: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expand: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.union([
        ApiModifyKeySuccessSchema,
        v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ]),
    ),
  getTykMcpsApiID: oc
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
      v.object({
        apiID: v.string(),
        expand: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
  putTykMcpsApiID: oc
    .route({
      method: 'PUT',
      path: '/tyk/mcps/{apiID}',
      tags: ['MCP Proxies'],
      summary: 'Update an MCP Proxy definition.',
      description:
        'Update an existing MCP Proxy definition. Body is validated against the MCP JSON schema. A Gateway reload is required for changes to take effect.',
      successDescription: 'MCP Proxy definition updated.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  deleteTykMcpsApiID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/mcps/{apiID}',
      tags: ['MCP Proxies'],
      summary: 'Delete an MCP Proxy definition.',
      description:
        'Delete an MCP Proxy definition. A Gateway reload is required to unload the proxy from the running Gateway.',
      successDescription: 'MCP Proxy definition deleted.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  deleteTykCacheApiID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/cache/{apiID}',
      tags: ['Cache Invalidation'],
      summary: 'Invalidate cache.',
      description: 'Invalidate cache for the given API.',
      successDescription: 'Cache invalidated.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiStatusMessageSchema),
  deleteTykCacheJwksApiID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/cache/jwks/{apiID}',
      tags: ['JWK cache invalidation'],
      summary: 'Invalidate cache for given API ID.',
      description: 'Invalidate JWK cache for the given API.',
      successDescription: 'Cache invalidated.',
    })
    .input(v.object({ apiID: v.string() }))
    .output(ApiStatusMessageSchema),
  deleteTykCacheJwks: oc
    .route({
      method: 'DELETE',
      path: '/tyk/cache/jwks',
      tags: ['JWK cache invalidation'],
      summary: 'Invalidate JWK cache for all APIs',
      description: 'Invalidate JWK cache for all APIs.',
      successDescription: 'Cache invalidated.',
    })
    .output(ApiStatusMessageSchema),
  getTykCerts: oc
    .route({
      method: 'GET',
      path: '/tyk/certs',
      tags: ['Certs'],
      summary: 'List certificates.',
      description: 'List all certificates in the Tyk Gateway.',
    })
    .input(v.object({ org_id: v.optional(v.string()), mode: v.optional(v.literal('detailed')) }))
    .output(v.union([APIAllCertificateBasicsSchema, APIAllCertificatesSchema])),
  postTykCerts: oc
    .route({
      method: 'POST',
      path: '/tyk/certs',
      tags: ['Certs'],
      summary: 'Add a certificate.',
      description: 'Add a certificate to the Tyk Gateway.',
      successDescription: 'New certificate added.',
    })
    .input(v.object({ org_id: v.optional(v.string()) }))
    .output(APICertificateStatusMessageSchema),
  getTykCertsCertID: oc
    .route({
      method: 'GET',
      path: '/tyk/certs/{certID}',
      tags: ['Certs'],
      summary:
        'Return one certificate or list multiple certificates in the Tyk Gateway given a comma separated list of cert IDs.',
      description:
        'Note that the certID path parameter can take a list of certIDs separated with commas (e.g /tyk/certs/certIDOne,certIDTwo).\n If you send a single certID it will return a single CertificateMeta object otherwise if you send more than two certIDs is will return an array of certificateMeta objects.',
    })
    .input(v.object({ certID: v.string() }))
    .output(v.union([CertsCertificateMetaSchema, v.nullable(v.array(CertsCertificateMetaSchema))])),
  deleteTykCertsCertID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/certs/{certID}',
      tags: ['Certs'],
      summary: 'Delete certificate.',
      description: 'Delete certificate by ID.',
      successDescription: 'Deleted certificate.',
    })
    .input(v.object({ certID: v.string(), org_id: v.optional(v.string()) }))
    .output(ApiStatusMessageSchema),
  postTykDebug: oc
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
    .output(TraceResponseSchema),
  getTykKeys: oc
    .route({
      method: 'GET',
      path: '/tyk/keys',
      tags: ['Keys'],
      summary: 'List keys.',
      description: 'List all the API keys.',
      successDescription: 'List of all API keys.',
    })
    .output(ApiAllKeysSchema),
  postTykKeys: oc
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
      v.object({
        hashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        alias: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
        ),
        allowance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        apply_policies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
          ),
        ),
        apply_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'deprecated use apply_policies going forward instead to send a list of policies ids',
            ),
            v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
          ),
        ),
        basic_auth_data: v.optional(BasicAuthDataSchema),
        certificate: v.optional(v.string()),
        data_expires: v.optional(
          v.pipe(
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
        ),
        date_created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
          ),
        ),
        enable_detail_recording: v.optional(
          v.pipe(
            v.boolean(),
            v.description('deprecated use enable_detailed_recording going forward instead'),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
        enable_detailed_recording: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        expires: v.optional(
          v.pipe(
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
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        hmac_string: v.optional(v.string()),
        id_extractor_deadline: v.optional(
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
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        jwt_data: v.optional(JWTDataSchema),
        last_check: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1710302206'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
          ),
        ),
        monitor: v.optional(MonitorSchema),
        oauth_client_id: v.optional(v.string()),
        oauth_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_remaining: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        quota_renews: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        rsa_certificate_id: v.optional(v.string()),
        session_lifetime: v.optional(
          v.pipe(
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
        ),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
        ),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  getTykKeysKeyID: oc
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
      v.object({
        keyID: v.string(),
        hashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SessionStateSchema),
  postTykKeysKeyID: oc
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
      v.object({
        keyID: v.string(),
        suppress_reset: v.optional(v.literal('1')),
        hashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        alias: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
        ),
        allowance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        apply_policies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
          ),
        ),
        apply_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'deprecated use apply_policies going forward instead to send a list of policies ids',
            ),
            v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
          ),
        ),
        basic_auth_data: v.optional(BasicAuthDataSchema),
        certificate: v.optional(v.string()),
        data_expires: v.optional(
          v.pipe(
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
        ),
        date_created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
          ),
        ),
        enable_detail_recording: v.optional(
          v.pipe(
            v.boolean(),
            v.description('deprecated use enable_detailed_recording going forward instead'),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
        enable_detailed_recording: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        expires: v.optional(
          v.pipe(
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
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        hmac_string: v.optional(v.string()),
        id_extractor_deadline: v.optional(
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
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        jwt_data: v.optional(JWTDataSchema),
        last_check: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1710302206'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
          ),
        ),
        monitor: v.optional(MonitorSchema),
        oauth_client_id: v.optional(v.string()),
        oauth_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_remaining: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        quota_renews: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        rsa_certificate_id: v.optional(v.string()),
        session_lifetime: v.optional(
          v.pipe(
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
        ),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
        ),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  putTykKeysKeyID: oc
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
      v.object({
        keyID: v.string(),
        suppress_reset: v.optional(v.literal('1')),
        hashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        alias: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
        ),
        allowance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        apply_policies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
          ),
        ),
        apply_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'deprecated use apply_policies going forward instead to send a list of policies ids',
            ),
            v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
          ),
        ),
        basic_auth_data: v.optional(BasicAuthDataSchema),
        certificate: v.optional(v.string()),
        data_expires: v.optional(
          v.pipe(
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
        ),
        date_created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
          ),
        ),
        enable_detail_recording: v.optional(
          v.pipe(
            v.boolean(),
            v.description('deprecated use enable_detailed_recording going forward instead'),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
        enable_detailed_recording: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        expires: v.optional(
          v.pipe(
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
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        hmac_string: v.optional(v.string()),
        id_extractor_deadline: v.optional(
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
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        jwt_data: v.optional(JWTDataSchema),
        last_check: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1710302206'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
          ),
        ),
        monitor: v.optional(MonitorSchema),
        oauth_client_id: v.optional(v.string()),
        oauth_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_remaining: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        quota_renews: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        rsa_certificate_id: v.optional(v.string()),
        session_lifetime: v.optional(
          v.pipe(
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
        ),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
        ),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  deleteTykKeysKeyID: oc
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
      v.object({
        keyID: v.string(),
        hashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  postTykKeysCreate: oc
    .route({
      method: 'POST',
      path: '/tyk/keys/create',
      tags: ['Keys'],
      summary: 'Create a key.',
      description: 'Create a key.',
      successDescription: 'Key created.',
    })
    .input(SessionStateSchema)
    .output(ApiModifyKeySuccessSchema),
  postTykKeysPolicyKeyID: oc
    .route({
      method: 'POST',
      path: '/tyk/keys/policy/{keyID}',
      tags: ['Keys'],
      summary: 'Set policies for a hashed key.',
      description: 'This will set policies to a hashed key.',
      successDescription: 'Updated hashed key.',
    })
    .input(
      v.object({
        keyID: v.string(),
        apply_policies: v.optional(v.nullable(v.array(v.string()))),
        policy: v.optional(v.string()),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  postTykKeysPreview: oc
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
    .output(SessionStateSchema),
  getTykOauthClientsApiID: oc
    .route({
      method: 'GET',
      path: '/tyk/oauth/clients/{apiID}',
      tags: ['OAuth'],
      summary: 'List oAuth clients',
      description: 'OAuth Clients are organised by API ID, and therefore are queried as such.',
      successDescription: 'Get OAuth client details or a list of OAuth clients',
    })
    .input(v.object({ apiID: v.string() }))
    .output(v.array(NewClientRequestSchema)),
  getTykOauthClientsApiIDKeyName: oc
    .route({
      method: 'GET',
      path: '/tyk/oauth/clients/{apiID}/{keyName}',
      tags: ['OAuth'],
      summary: 'Get OAuth client',
      description: 'Get OAuth client details tied to an api',
      successDescription: 'OAuth client details',
    })
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(NewClientRequestSchema),
  putTykOauthClientsApiIDKeyName: oc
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
      v.object({
        apiID: v.string(),
        keyName: v.string(),
        api_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['keyless'] }))),
        client_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2a06b398c17f46908de3dffcb71ef87b'] })),
        ),
        description: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['google client login'] })),
        ),
        meta_data: v.optional(v.nullable(v.record(v.string(), v.string()))),
        policy_id: v.optional(v.string()),
        redirect_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://httpbin.org/ip'] })),
        ),
        secret: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'] }),
          ),
        ),
      }),
    )
    .output(NewClientRequestSchema),
  deleteTykOauthClientsApiIDKeyName: oc
    .route({
      method: 'DELETE',
      path: '/tyk/oauth/clients/{apiID}/{keyName}',
      tags: ['OAuth'],
      summary: 'Delete OAuth client',
      description:
        'Please note that tokens issued with the client ID will still be valid until they expire.',
      successDescription: 'OAuth client deleted',
    })
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  putTykOauthClientsApiIDKeyNameRotate: oc
    .route({
      method: 'PUT',
      path: '/tyk/oauth/clients/{apiID}/{keyName}/rotate',
      tags: ['OAuth'],
      summary: 'Rotate the oath client secret',
      description: 'Generate a new secret',
      successDescription: 'New secret has been created',
    })
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(NewClientRequestSchema),
  getTykOauthClientsApiIDKeyNameTokens: oc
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
      v.object({
        apiID: v.string(),
        keyName: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(
      v.union([PaginatedOAuthClientTokensSchema, v.nullable(v.array(OAuthClientTokenSchema))]),
    ),
  getTykOauthClientsApisAppID: oc
    .route({
      method: 'GET',
      path: '/tyk/oauth/clients/apis/{appID}',
      tags: ['OAuth'],
      summary: 'Get API IDs for APIS that use the specified client_id(appID) for OAuth',
      description:
        'Get all API IDs for APIs that have use_oauth2 enabled and use the client_id (appID) specified in the path parameter for OAuth2. You can use the org_id query parameter to specify from which organization you want the API IDs to be returned. To return APIs from all organizations, send org_id as an empty string.',
      successDescription: 'Return an array of apis ids',
    })
    .input(v.object({ appID: v.string(), orgID: v.optional(v.string()) }))
    .output(v.array(v.string())),
  postTykOauthClientsCreate: oc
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
    .output(NewClientRequestSchema),
  deleteTykOauthRefreshKeyName: oc
    .route({
      method: 'DELETE',
      path: '/tyk/oauth/refresh/{keyName}',
      tags: ['OAuth'],
      summary: 'Invalidate OAuth refresh token',
      description:
        'It is possible to invalidate refresh tokens in order to manage OAuth client access more robustly.',
      successDescription: 'Deleted',
    })
    .input(v.object({ keyName: v.string(), api_id: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  postTykOauthRevoke: oc
    .route({
      method: 'POST',
      path: '/tyk/oauth/revoke',
      tags: ['OAuth'],
      summary: 'revoke token',
      description: 'revoke a single token',
      successDescription: 'token revoked',
    })
    .output(ApiStatusMessageSchema),
  postTykOauthRevokeAll: oc
    .route({
      method: 'POST',
      path: '/tyk/oauth/revoke_all',
      tags: ['OAuth'],
      summary: "Revoke all client's tokens",
      description: 'Revoke all the tokens for a given oauth client',
      successDescription: 'tokens revoked',
    })
    .output(ApiStatusMessageSchema),
  deleteTykOauthTokens: oc
    .route({
      method: 'DELETE',
      path: '/tyk/oauth/tokens',
      tags: ['OAuth'],
      summary: 'Purge lapsed OAuth tokens',
      description: 'Purge all lapsed OAuth token',
      successDescription: 'lapsed tokens purged successfully',
    })
    .input(v.object({ scope: v.literal('lapsed') }))
    .output(ApiStatusMessageSchema),
  getTykOrgKeys: oc
    .route({
      method: 'GET',
      path: '/tyk/org/keys',
      tags: ['Organisation Quotas'],
      summary: 'List Organisation Keys',
      description:
        "You can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set 'rate' or 'per' to zero, or don't add them to your request.",
      successDescription: 'List of all org keys',
    })
    .input(v.object({ filter: v.optional(v.string()) }))
    .output(ApiAllKeysSchema),
  getTykOrgKeysKeyID: oc
    .route({
      method: 'GET',
      path: '/tyk/org/keys/{keyID}',
      tags: ['Organisation Quotas'],
      summary: 'Get an Organisation Key',
      description:
        'Get session info about specified organisation key. Should return up to date rate limit and quota usage numbers.',
    })
    .input(v.object({ keyID: v.string(), orgID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          access_rights: v.nullable(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  allowed_urls: v.nullable(
                    v.array(
                      v.partial(
                        v.object({ methods: v.nullable(v.array(v.string())), url: v.string() }),
                      ),
                    ),
                  ),
                  api_id: v.string(),
                  api_name: v.string(),
                  limit: v.partial(
                    v.object({
                      per: v.pipe(v.number(), v.integer()),
                      quota_max: v.pipe(v.number(), v.integer()),
                      quota_remaining: v.pipe(v.number(), v.integer()),
                      quota_renewal_rate: v.pipe(v.number(), v.integer()),
                      rate: v.pipe(v.number(), v.integer()),
                      throttle_interval: v.pipe(v.number(), v.integer()),
                      throttle_retry_limit: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  versions: v.nullable(v.array(v.string())),
                }),
              ),
            ),
          ),
          alias: v.string(),
          allowance: v.pipe(v.number(), v.integer()),
          apply_policies: v.nullable(v.array(v.string())),
          date_created: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          enable_detailed_recording: v.boolean(),
          last_updated: v.string(),
          meta_data: v.nullable(v.record(v.string(), v.string())),
          org_id: v.string(),
          per: v.pipe(v.number(), v.integer()),
          quota_max: v.pipe(v.number(), v.integer()),
          quota_renewal_rate: v.pipe(v.number(), v.integer()),
          quota_renews: v.pipe(v.number(), v.integer()),
          rate: v.pipe(v.number(), v.integer()),
          tags: v.nullable(v.array(v.string())),
          throttle_interval: v.pipe(v.number(), v.integer()),
          throttle_retry_limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  postTykOrgKeysKeyID: oc
    .route({
      method: 'POST',
      path: '/tyk/org/keys/{keyID}',
      tags: ['Organisation Quotas'],
      summary: 'Create an organisation key',
      description:
        'This work similar to Keys API except that Key ID is always equals Organisation ID',
    })
    .input(
      v.object({
        keyID: v.string(),
        reset_quota: v.optional(v.literal('1')),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        alias: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
        ),
        allowance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        apply_policies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
          ),
        ),
        apply_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'deprecated use apply_policies going forward instead to send a list of policies ids',
            ),
            v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
          ),
        ),
        basic_auth_data: v.optional(BasicAuthDataSchema),
        certificate: v.optional(v.string()),
        data_expires: v.optional(
          v.pipe(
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
        ),
        date_created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
          ),
        ),
        enable_detail_recording: v.optional(
          v.pipe(
            v.boolean(),
            v.description('deprecated use enable_detailed_recording going forward instead'),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
        enable_detailed_recording: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        expires: v.optional(
          v.pipe(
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
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        hmac_string: v.optional(v.string()),
        id_extractor_deadline: v.optional(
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
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        jwt_data: v.optional(JWTDataSchema),
        last_check: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1710302206'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
          ),
        ),
        monitor: v.optional(MonitorSchema),
        oauth_client_id: v.optional(v.string()),
        oauth_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_remaining: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        quota_renews: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        rsa_certificate_id: v.optional(v.string()),
        session_lifetime: v.optional(
          v.pipe(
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
        ),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
        ),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  putTykOrgKeysKeyID: oc
    .route({
      method: 'PUT',
      path: '/tyk/org/keys/{keyID}',
      tags: ['Organisation Quotas'],
      summary: 'Update Organisation Key',
      description:
        "This work similar to Keys API except that Key ID is always equals Organisation ID\n\nFor Gateway v2.6.0 onwards, you can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set `rate` or `per` to zero, or don't add them to your request.",
    })
    .input(
      v.object({
        keyID: v.string(),
        reset_quota: v.optional(v.literal('1')),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        alias: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['portal-developer@example.org'] })),
        ),
        allowance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        apply_policies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['641c15dd0fffb800010197bf']] }),
          ),
        ),
        apply_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'deprecated use apply_policies going forward instead to send a list of policies ids',
            ),
            v.metadata({ examples: ['641c15dd0fffb800010197bf'], deprecated: true }),
          ),
        ),
        basic_auth_data: v.optional(BasicAuthDataSchema),
        certificate: v.optional(v.string()),
        data_expires: v.optional(
          v.pipe(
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
        ),
        date_created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-03-13T03:56:46.568042549Z'] }),
          ),
        ),
        enable_detail_recording: v.optional(
          v.pipe(
            v.boolean(),
            v.description('deprecated use enable_detailed_recording going forward instead'),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
        enable_detailed_recording: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        expires: v.optional(
          v.pipe(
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
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        hmac_string: v.optional(v.string()),
        id_extractor_deadline: v.optional(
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
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        jwt_data: v.optional(JWTDataSchema),
        last_check: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1710302206'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.metadata({ examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }] }),
          ),
        ),
        monitor: v.optional(MonitorSchema),
        oauth_client_id: v.optional(v.string()),
        oauth_keys: v.optional(v.nullable(v.record(v.string(), v.string()))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_remaining: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        quota_renews: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        rsa_certificate_id: v.optional(v.string()),
        session_lifetime: v.optional(
          v.pipe(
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
        ),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['edge', 'edge-eu']] })),
        ),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  deleteTykOrgKeysKeyID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/org/keys/{keyID}',
      tags: ['Organisation Quotas'],
      summary: 'Delete Key',
      description:
        'Deleting a key will remove all limits from organisation. It does not affects regular keys created within organisation.',
    })
    .input(v.object({ keyID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  getTykPolicies: oc
    .route({
      method: 'GET',
      path: '/tyk/policies',
      tags: ['Policies'],
      summary: 'List policies.',
      description: 'Retrieve all the policies in your Tyk instance. Returns an array policies.',
      successDescription: 'List of all policies.',
    })
    .output(v.array(PolicySchema)),
  postTykPolicies: oc
    .route({
      method: 'POST',
      path: '/tyk/policies',
      tags: ['Policies'],
      summary: 'Create a policy.',
      description: 'Create a policy in your Tyk Instance.',
      successDescription: 'Policy created.',
    })
    .input(PolicySchema)
    .output(ApiModifyKeySuccessSchema),
  getTykPoliciesPolID: oc
    .route({
      method: 'GET',
      path: '/tyk/policies/{polID}',
      tags: ['Policies'],
      summary: 'Get a policy.',
      description: 'You can retrieve details of a single policy by ID in your Tyk instance.',
      successDescription: 'Get details of a single policy.',
    })
    .input(v.object({ polID: v.string() }))
    .output(PolicySchema),
  putTykPoliciesPolID: oc
    .route({
      method: 'PUT',
      path: '/tyk/policies/{polID}',
      tags: ['Policies'],
      summary: 'Update a policy.',
      description: 'You can update a Policy in your Tyk Instance by ID.',
      successDescription: 'Policy updated',
    })
    .input(
      v.object({
        polID: v.string(),
        _id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5ead7120575961000181867e'] }))),
        access_rights: v.optional(v.nullable(v.record(v.string(), AccessDefinitionSchema))),
        active: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        enable_http_signature_validation: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        graphql_access_rights: v.optional(
          v.nullable(v.record(v.string(), GraphAccessDefinitionSchema)),
        ),
        hmac_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5ead7120575961000181867e'] }))),
        is_inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        key_expires_in: v.optional(
          v.pipe(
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
        ),
        last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1655965189'] }))),
        max_query_depth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
        meta_data: v.optional(v.nullable(v.record(v.string(), v.any()))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore Policy'] }))),
        org_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
        ),
        partitions: v.optional(PolicyPartitionsSchema),
        per: v.optional(v.pipe(v.number(), v.metadata({ examples: [60] }))),
        post_expiry_action: v.optional(
          v.pipe(
            v.picklist(['retain', 'delete']),
            v.description(
              'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
            ),
            v.metadata({ examples: ['delete'] }),
          ),
        ),
        post_expiry_grace_period: v.optional(
          v.pipe(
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
        ),
        quota_max: v.optional(
          v.pipe(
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
        ),
        quota_renewal_rate: v.optional(
          v.pipe(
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
        ),
        rate: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        smoothing: v.optional(RateLimitSmoothingSchema),
        tags: v.optional(v.nullable(v.array(v.string()))),
        throttle_interval: v.optional(v.pipe(v.number(), v.metadata({ examples: [-1] }))),
        throttle_retry_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [-1] })),
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema),
  deleteTykPoliciesPolID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/policies/{polID}',
      tags: ['Policies'],
      summary: 'Delete a policy.',
      description: 'Delete a policy by ID in your Tyk instance.',
      successDescription: 'Deleted policy by ID',
    })
    .input(v.object({ polID: v.string() }))
    .output(ApiModifyKeySuccessSchema),
  getTykReload: oc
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
      v.object({
        block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiStatusMessageSchema),
  getTykReloadGroup: oc
    .route({
      method: 'GET',
      path: '/tyk/reload/group',
      tags: ['Hot Reload'],
      summary: 'Hot-reload a group of Tyk nodes.',
      description:
        'To reload a whole group of Tyk nodes (without using the Dashboard or host manager). You can send an API request to a single node, this node will then send a notification through the pub/sub infrastructure to all other listening nodes (including the host manager if it is being used to manage Nginx) which will then trigger a global reload.',
      successDescription: 'Reload the Tyk Gateway.',
    })
    .output(ApiStatusMessageSchema),
  postListenPathTykBatch: oc
    .route({
      method: 'POST',
      path: '/{listen_path}/tyk/batch',
      tags: ['Batch requests'],
      summary: 'Run batch request.',
      description: 'Endpoint to run batch request.',
      successDescription: 'Success.',
    })
    .input(
      v.object({
        listen_path: v.string(),
        requests: v.optional(v.nullable(v.array(RequestDefinitionSchema))),
        suppress_parallel_execution: v.optional(v.boolean()),
      }),
    )
    .output(v.array(BatchReplyUnitSchema)),
  getTykSchema: oc
    .route({
      method: 'GET',
      path: '/tyk/schema',
      tags: ['Schema'],
      summary: 'Get OAS schema.',
      description: 'Get OAS schema definition using a version.',
      successDescription: 'OAS schema response.',
    })
    .input(v.object({ oasVersion: v.optional(v.string()) }))
    .output(OASSchemaResponseSchema),
}
