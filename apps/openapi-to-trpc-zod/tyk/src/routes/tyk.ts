import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const tykRouter = t.router({
  getTykApis: t.procedure.output(z.array(APIDefinitionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykApis: t.procedure
    .input(
      z.object({
        base_api_id: z.string().exactOptional(),
        base_api_version_name: z.string().exactOptional(),
        new_version_name: z.string().exactOptional(),
        set_default: z.boolean().exactOptional(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(APIDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisApiID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiIDVersions: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        searchText: z.string().exactOptional(),
        accessType: z.enum(['internal', 'external']).exactOptional(),
      }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOas: t.procedure
    .input(z.object({ mode: z.literal('public').exactOptional() }))
    .output(
      z.array(
        z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOas: t.procedure
    .input(
      z.object({
        base_api_id: z.string().exactOptional(),
        base_api_version_name: z.string().exactOptional(),
        new_version_name: z.string().exactOptional(),
        set_default: z.boolean().exactOptional(),
        body: z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiID: t.procedure
    .input(z.object({ mode: z.literal('public').exactOptional(), apiID: z.string() }))
    .output(
      z.intersection(
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisOasApiID: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        body: z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisOasApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTykApisOasApiID: t.procedure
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
        body: Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDExport: t.procedure
    .input(z.object({ apiID: z.string(), mode: z.literal('public').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDVersions: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        searchText: z.string().exactOptional(),
        accessType: z.enum(['internal', 'external']).exactOptional(),
      }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasExport: t.procedure
    .input(z.object({ mode: z.literal('public').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOasImport: t.procedure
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
        set_default: z.boolean().exactOptional(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcps: t.procedure
    .output(
      z.array(
        z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykMcps: t.procedure
    .input(
      z.object({
        dryRun: z.boolean().default(false).exactOptional(),
        expand: z.boolean().default(false).exactOptional(),
        body: z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcpsApiID: t.procedure
    .input(z.object({ apiID: z.string(), expand: z.boolean().default(false).exactOptional() }))
    .output(
      z.intersection(
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykMcpsApiID: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        body: z.intersection(
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykMcpsApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwksApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwks: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykCerts: t.procedure
    .input(
      z.object({ org_id: z.string().exactOptional(), mode: z.literal('detailed').exactOptional() }),
    )
    .output(z.xor([APIAllCertificateBasicsSchema, APIAllCertificatesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykCerts: t.procedure
    .input(z.object({ org_id: z.string().exactOptional() }))
    .output(APICertificateStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykCertsCertID: t.procedure
    .input(z.object({ certID: z.string() }))
    .output(z.xor([CertsCertificateMetaSchema, z.array(CertsCertificateMetaSchema).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCertsCertID: t.procedure
    .input(z.object({ certID: z.string(), org_id: z.string().exactOptional() }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykDebug: t.procedure
    .input(TraceRequestSchema)
    .output(TraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeys: t.procedure.output(ApiAllKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykKeys: t.procedure
    .input(
      z.object({
        hashed: z.boolean().exactOptional(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeysKeyID: t.procedure
    .input(z.object({ hashed: z.boolean().exactOptional(), keyID: z.string() }))
    .output(SessionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykKeysKeyID: t.procedure
    .input(
      z.object({
        suppress_reset: z.literal('1').exactOptional(),
        hashed: z.boolean().exactOptional(),
        keyID: z.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysKeyID: t.procedure
    .input(
      z.object({
        suppress_reset: z.literal('1').exactOptional(),
        hashed: z.boolean().exactOptional(),
        keyID: z.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykKeysKeyID: t.procedure
    .input(z.object({ hashed: z.boolean().exactOptional(), keyID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysCreate: t.procedure
    .input(SessionStateSchema)
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPolicyKeyID: t.procedure
    .input(
      z.object({
        keyID: z.string(),
        apply_policies: z.array(z.string()).nullable().exactOptional(),
        policy: z.string().exactOptional(),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPreview: t.procedure
    .input(SessionStateSchema)
    .output(SessionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiID: t.procedure
    .input(z.object({ apiID: z.string() }))
    .output(z.array(NewClientRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyName: t.procedure
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
    .output(NewClientRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyName: t.procedure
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
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthClientsApiIDKeyName: t.procedure
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyNameRotate: t.procedure
    .input(z.object({ apiID: z.string(), keyName: z.string() }))
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyNameTokens: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        keyName: z.string(),
        page: z.int().default(1).exactOptional(),
      }),
    )
    .output(z.xor([PaginatedOAuthClientTokensSchema, z.array(OAuthClientTokenSchema).nullable()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApisAppID: t.procedure
    .input(z.object({ appID: z.string(), orgID: z.string().exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthClientsCreate: t.procedure
    .input(NewClientRequestSchema)
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthRefreshKeyName: t.procedure
    .input(z.object({ keyName: z.string(), api_id: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthRevoke: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykOauthRevokeAll: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteTykOauthTokens: t.procedure
    .input(z.object({ scope: z.literal('lapsed') }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeys: t.procedure
    .input(z.object({ filter: z.string().exactOptional() }))
    .output(ApiAllKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeysKeyID: t.procedure
    .input(z.object({ orgID: z.string().exactOptional(), keyID: z.string() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOrgKeysKeyID: t.procedure
    .input(
      z.object({
        reset_quota: z.literal('1').exactOptional(),
        keyID: z.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOrgKeysKeyID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOrgKeysKeyID: t.procedure
    .input(z.object({ keyID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPolicies: t.procedure.output(z.array(PolicySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykPolicies: t.procedure
    .input(PolicySchema)
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPoliciesPolID: t.procedure
    .input(z.object({ polID: z.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykPoliciesPolID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykPoliciesPolID: t.procedure
    .input(z.object({ polID: z.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReload: t.procedure
    .input(z.object({ block: z.boolean().exactOptional() }))
    .output(ApiStatusMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReloadGroup: t.procedure.output(ApiStatusMessageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykSchema: t.procedure
    .input(z.object({ oasVersion: z.string().exactOptional() }))
    .output(OASSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
