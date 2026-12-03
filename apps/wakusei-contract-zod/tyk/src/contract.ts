import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.array(APIDefinitionSchema)),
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
      z.object({
        base_api_id: z.string().exactOptional(),
        base_api_version_name: z.string().exactOptional(),
        new_version_name: z.string().exactOptional(),
        set_default: z.stringbool().exactOptional(),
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
        error_overrides: z
          .record(z.string(), z.array(ErrorOverrideSchema))
          .nullable()
          .exactOptional(),
        error_overrides_disabled: z.boolean().exactOptional(),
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
    .input(z.object({ apiID: z.string() }))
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
      z.object({
        apiID: z.string(),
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
        error_overrides: z
          .record(z.string(), z.array(ErrorOverrideSchema))
          .nullable()
          .exactOptional(),
        error_overrides_disabled: z.boolean().exactOptional(),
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
    .input(z.object({ apiID: z.string() }))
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
      z.object({
        apiID: z.string(),
        searchText: z.string().exactOptional(),
        accessType: z.enum(['internal', 'external']).exactOptional(),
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
    .input(z.object({ mode: z.literal('public').exactOptional() }))
    .output(
      z.array(
        z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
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
      z.object({
        base_api_id: z.string().exactOptional(),
        base_api_version_name: z.string().exactOptional(),
        new_version_name: z.string().exactOptional(),
        set_default: z.stringbool().exactOptional(),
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
    .input(z.object({ apiID: z.string(), mode: z.literal('public').exactOptional() }))
    .output(
      z.intersection(
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ),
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
    .input(z.object({ apiID: z.string() }))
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
    .input(z.object({ apiID: z.string() }))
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
      z.object({
        apiID: z.string(),
        upstreamURL: z.string().exactOptional(),
        listenPath: z.string().exactOptional(),
        customDomain: z.string().exactOptional(),
        allowList: BooleanQueryParamSchema.exactOptional(),
        validateRequest: BooleanQueryParamSchema.exactOptional(),
        mockResponse: BooleanQueryParamSchema.exactOptional(),
        authentication: BooleanQueryParamSchema.exactOptional(),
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
    .input(z.object({ apiID: z.string(), mode: z.literal('public').exactOptional() })),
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
      z.object({
        apiID: z.string(),
        searchText: z.string().exactOptional(),
        accessType: z.enum(['internal', 'external']).exactOptional(),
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
    .input(z.object({ mode: z.literal('public').exactOptional() })),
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
      z.object({
        upstreamURL: z.string().exactOptional(),
        listenPath: z.string().exactOptional(),
        customDomain: z.string().exactOptional(),
        allowList: BooleanQueryParamSchema.exactOptional(),
        validateRequest: BooleanQueryParamSchema.exactOptional(),
        mockResponse: BooleanQueryParamSchema.exactOptional(),
        authentication: BooleanQueryParamSchema.exactOptional(),
        base_api_id: z.string().exactOptional(),
        base_api_version_name: z.string().exactOptional(),
        new_version_name: z.string().exactOptional(),
        set_default: z.stringbool().exactOptional(),
        openapi: z.string().regex(/^3\.0\.\d(-.+)?$/),
        info: z.lazy(() => Info),
        externalDocs: z.lazy(() => ExternalDocumentation).exactOptional(),
        servers: z.array(z.lazy(() => Server)).exactOptional(),
        security: z.array(z.lazy(() => SecurityRequirement)).exactOptional(),
        tags: z
          .array(z.lazy(() => Tag))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        paths: z.lazy(() => Paths),
        components: z.lazy(() => Components).exactOptional(),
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
      z.array(
        z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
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
      z.object({
        dryRun: z.stringbool().default(false).exactOptional(),
        expand: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.xor([
        ApiModifyKeySuccessSchema,
        z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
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
    .input(z.object({ apiID: z.string(), expand: z.stringbool().default(false).exactOptional() }))
    .output(
      z.intersection(
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ),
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
    .input(z.object({ apiID: z.string() }))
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
    .input(z.object({ apiID: z.string() }))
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
    .input(z.object({ apiID: z.string() }))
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
    .input(z.object({ apiID: z.string() }))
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
    .input(
      z.object({ org_id: z.string().exactOptional(), mode: z.literal('detailed').exactOptional() }),
    )
    .output(z.xor([APIAllCertificateBasicsSchema, APIAllCertificatesSchema])),
  postTykCerts: oc
    .route({
      method: 'POST',
      path: '/tyk/certs',
      tags: ['Certs'],
      summary: 'Add a certificate.',
      description: 'Add a certificate to the Tyk Gateway.',
      successDescription: 'New certificate added.',
    })
    .input(z.object({ org_id: z.string().exactOptional() }))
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
    .input(z.object({ certID: z.string() }))
    .output(z.xor([CertsCertificateMetaSchema, z.array(CertsCertificateMetaSchema).nullable()])),
  deleteTykCertsCertID: oc
    .route({
      method: 'DELETE',
      path: '/tyk/certs/{certID}',
      tags: ['Certs'],
      summary: 'Delete certificate.',
      description: 'Delete certificate by ID.',
      successDescription: 'Deleted certificate.',
    })
    .input(z.object({ certID: z.string(), org_id: z.string().exactOptional() }))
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
      z.object({
        hashed: z.stringbool().exactOptional(),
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
    .input(z.object({ keyID: z.string(), hashed: z.stringbool().exactOptional() }))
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
      z.object({
        keyID: z.string(),
        suppress_reset: z.literal('1').exactOptional(),
        hashed: z.stringbool().exactOptional(),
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
      z.object({
        keyID: z.string(),
        suppress_reset: z.literal('1').exactOptional(),
        hashed: z.stringbool().exactOptional(),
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
    .input(z.object({ keyID: z.string(), hashed: z.stringbool().exactOptional() }))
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
      z.object({
        keyID: z.string(),
        apply_policies: z.array(z.string()).nullable().exactOptional(),
        policy: z.string().exactOptional(),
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
    .input(z.object({ apiID: z.string() }))
    .output(z.array(NewClientRequestSchema)),
  getTykOauthClientsApiIDKeyName: oc
    .route({
      method: 'GET',
      path: '/tyk/oauth/clients/{apiID}/{keyName}',
      tags: ['OAuth'],
      summary: 'Get OAuth client',
      description: 'Get OAuth client details tied to an api',
      successDescription: 'OAuth client details',
    })
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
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
      z.object({
        apiID: z.string(),
        keyName: z.string(),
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
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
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
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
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
      z.object({
        apiID: z.string(),
        keyName: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(z.xor([PaginatedOAuthClientTokensSchema, z.array(OAuthClientTokenSchema).nullable()])),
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
    .input(z.object({ appID: z.string(), orgID: z.string().exactOptional() }))
    .output(z.array(z.string())),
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
    .input(z.object({ keyName: z.string(), api_id: z.string() }))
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
    .input(z.object({ scope: z.literal('lapsed') }))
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
    .input(z.object({ filter: z.string().exactOptional() }))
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
    .input(z.object({ keyID: z.string(), orgID: z.string().exactOptional() }))
    .output(
      z.object({
        access_rights: z
          .record(
            z.string(),
            z.object({
              allowed_urls: z
                .array(
                  z.object({
                    methods: z.array(z.string()).nullable().exactOptional(),
                    url: z.string().exactOptional(),
                  }),
                )
                .nullable()
                .exactOptional(),
              api_id: z.string().exactOptional(),
              api_name: z.string().exactOptional(),
              limit: z
                .object({
                  per: z.int().exactOptional(),
                  quota_max: z.int().exactOptional(),
                  quota_remaining: z.int().exactOptional(),
                  quota_renewal_rate: z.int().exactOptional(),
                  rate: z.int().exactOptional(),
                  throttle_interval: z.int().exactOptional(),
                  throttle_retry_limit: z.int().exactOptional(),
                })
                .exactOptional(),
              versions: z.array(z.string()).nullable().exactOptional(),
            }),
          )
          .nullable()
          .exactOptional(),
        alias: z.string().exactOptional(),
        allowance: z.int().exactOptional(),
        apply_policies: z.array(z.string()).nullable().exactOptional(),
        date_created: z.iso.datetime({ offset: true }).exactOptional(),
        enable_detailed_recording: z.boolean().exactOptional(),
        last_updated: z.string().exactOptional(),
        meta_data: z.record(z.string(), z.string()).nullable().exactOptional(),
        org_id: z.string().exactOptional(),
        per: z.int().exactOptional(),
        quota_max: z.int().exactOptional(),
        quota_renewal_rate: z.int().exactOptional(),
        quota_renews: z.int().exactOptional(),
        rate: z.int().exactOptional(),
        tags: z.array(z.string()).nullable().exactOptional(),
        throttle_interval: z.int().exactOptional(),
        throttle_retry_limit: z.int().exactOptional(),
      }),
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
      z.object({
        keyID: z.string(),
        reset_quota: z.literal('1').exactOptional(),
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
      z.object({
        keyID: z.string(),
        reset_quota: z.literal('1').exactOptional(),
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
    .input(z.object({ keyID: z.string() }))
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
    .output(z.array(PolicySchema)),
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
    .input(z.object({ polID: z.string() }))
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
      z.object({
        polID: z.string(),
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
    .input(z.object({ polID: z.string() }))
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
    .input(z.object({ block: z.stringbool().exactOptional() }))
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
      z.object({
        listen_path: z.string(),
        requests: z.array(RequestDefinitionSchema).nullable().exactOptional(),
        suppress_parallel_execution: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(BatchReplyUnitSchema)),
  getTykSchema: oc
    .route({
      method: 'GET',
      path: '/tyk/schema',
      tags: ['Schema'],
      summary: 'Get OAS schema.',
      description: 'Get OAS schema definition using a version.',
      successDescription: 'OAS schema response.',
    })
    .input(z.object({ oasVersion: z.string().exactOptional() }))
    .output(OASSchemaResponseSchema),
}
