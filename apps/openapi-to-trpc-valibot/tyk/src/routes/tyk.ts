import { initTRPC, TRPCError } from '@trpc/server'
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
  getTykApis: t.procedure.output(v.array(APIDefinitionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykApis: t.procedure
    .input(
      v.partial(
        v.object({
          base_api_id: v.string(),
          base_api_version_name: v.string(),
          new_version_name: v.string(),
          set_default: v.boolean(),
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
          tags: v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['Default', 'v1']] }),
          ),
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
      ),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(APIDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisApiID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiIDVersions: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        searchText: v.optional(v.string()),
        accessType: v.optional(v.picklist(['internal', 'external'])),
      }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOas: t.procedure
    .input(v.partial(v.object({ mode: v.literal('public') })))
    .output(
      v.array(
        v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOas: t.procedure
    .input(
      v.object({
        base_api_id: v.optional(v.string()),
        base_api_version_name: v.optional(v.string()),
        new_version_name: v.optional(v.string()),
        set_default: v.optional(v.boolean()),
        body: v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiID: t.procedure
    .input(v.object({ mode: v.optional(v.literal('public')), apiID: v.string() }))
    .output(
      v.intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisOasApiID: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        body: v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisOasApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTykApisOasApiID: t.procedure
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
        body: Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDExport: t.procedure
    .input(v.object({ apiID: v.string(), mode: v.optional(v.literal('public')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDVersions: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        searchText: v.optional(v.string()),
        accessType: v.optional(v.picklist(['internal', 'external'])),
      }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasExport: t.procedure
    .input(v.partial(v.object({ mode: v.literal('public') })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOasImport: t.procedure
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
        set_default: v.optional(v.boolean()),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcps: t.procedure
    .output(
      v.array(
        v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykMcps: t.procedure
    .input(
      v.object({
        dryRun: v.optional(v.boolean(), false),
        expand: v.optional(v.boolean(), false),
        body: v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcpsApiID: t.procedure
    .input(v.object({ apiID: v.string(), expand: v.optional(v.boolean(), false) }))
    .output(
      v.intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykMcpsApiID: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        body: v.intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykMcpsApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwksApiID: t.procedure
    .input(v.object({ apiID: v.string() }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwks: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykCerts: t.procedure
    .input(v.partial(v.object({ org_id: v.string(), mode: v.literal('detailed') })))
    .output(v.union([APIAllCertificateBasicsSchema, APIAllCertificatesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykCerts: t.procedure
    .input(v.partial(v.object({ org_id: v.string() })))
    .output(APICertificateStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykCertsCertID: t.procedure
    .input(v.object({ certID: v.string() }))
    .output(v.union([CertsCertificateMetaSchema, v.nullable(v.array(CertsCertificateMetaSchema))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCertsCertID: t.procedure
    .input(v.object({ certID: v.string(), org_id: v.optional(v.string()) }))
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
      v.partial(
        v.object({
          hashed: v.boolean(),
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
          tags: v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['edge', 'edge-eu']] }),
          ),
          throttle_interval: v.pipe(v.number(), v.metadata({ examples: [10] })),
          throttle_retry_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeysKeyID: t.procedure
    .input(v.object({ hashed: v.optional(v.boolean()), keyID: v.string() }))
    .output(SessionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykKeysKeyID: t.procedure
    .input(
      v.object({
        suppress_reset: v.optional(v.literal('1')),
        hashed: v.optional(v.boolean()),
        keyID: v.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysKeyID: t.procedure
    .input(
      v.object({
        suppress_reset: v.optional(v.literal('1')),
        hashed: v.optional(v.boolean()),
        keyID: v.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykKeysKeyID: t.procedure
    .input(v.object({ hashed: v.optional(v.boolean()), keyID: v.string() }))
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
      v.object({
        keyID: v.string(),
        apply_policies: v.optional(v.nullable(v.array(v.string()))),
        policy: v.optional(v.string()),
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
    .input(v.object({ apiID: v.string() }))
    .output(v.array(NewClientRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyName: t.procedure
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(NewClientRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyName: t.procedure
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
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthClientsApiIDKeyName: t.procedure
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyNameRotate: t.procedure
    .input(v.object({ apiID: v.string(), keyName: v.string() }))
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyNameTokens: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        keyName: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(
      v.union([PaginatedOAuthClientTokensSchema, v.nullable(v.array(OAuthClientTokenSchema))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApisAppID: t.procedure
    .input(v.object({ appID: v.string(), orgID: v.optional(v.string()) }))
    .output(v.array(v.string()))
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
    .input(v.object({ keyName: v.string(), api_id: v.string() }))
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
    .input(v.object({ scope: v.literal('lapsed') }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeys: t.procedure
    .input(v.partial(v.object({ filter: v.string() })))
    .output(ApiAllKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeysKeyID: t.procedure
    .input(v.object({ orgID: v.optional(v.string()), keyID: v.string() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOrgKeysKeyID: t.procedure
    .input(
      v.object({
        reset_quota: v.optional(v.literal('1')),
        keyID: v.string(),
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOrgKeysKeyID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOrgKeysKeyID: t.procedure
    .input(v.object({ keyID: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPolicies: t.procedure.output(v.array(PolicySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykPolicies: t.procedure
    .input(PolicySchema)
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPoliciesPolID: t.procedure
    .input(v.object({ polID: v.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykPoliciesPolID: t.procedure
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
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykPoliciesPolID: t.procedure
    .input(v.object({ polID: v.string() }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReload: t.procedure
    .input(v.partial(v.object({ block: v.boolean() })))
    .output(ApiStatusMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReloadGroup: t.procedure.output(ApiStatusMessageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykSchema: t.procedure
    .input(v.partial(v.object({ oasVersion: v.string() })))
    .output(OASSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
