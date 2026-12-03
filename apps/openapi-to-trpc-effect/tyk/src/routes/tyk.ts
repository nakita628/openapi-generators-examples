import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
  getTykApis: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(APIDefinitionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base_api_id: Schema.optionalKey(Schema.String),
          base_api_version_name: Schema.optionalKey(Schema.String),
          new_version_name: Schema.optionalKey(Schema.String),
          set_default: Schema.optionalKey(Schema.Boolean),
          CORS: Schema.optionalKey(CORSConfigSchema),
          active: Schema.optionalKey(Schema.Boolean),
          allowed_ips: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          analytics_plugin: Schema.optionalKey(AnalyticsPluginConfigSchema),
          api_id: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(AuthConfigSchema),
          auth_configs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, AuthConfigSchema)),
          ),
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
          config_data: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
          ),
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
              allowed_authorize_types: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)),
              ),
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
          response_processors: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ResponseProcessorSchema)),
          ),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          CORS: Schema.optionalKey(CORSConfigSchema),
          active: Schema.optionalKey(Schema.Boolean),
          allowed_ips: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          analytics_plugin: Schema.optionalKey(AnalyticsPluginConfigSchema),
          api_id: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(AuthConfigSchema),
          auth_configs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, AuthConfigSchema)),
          ),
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
          config_data: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
          ),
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
              allowed_authorize_types: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)),
              ),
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
          response_processors: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ResponseProcessorSchema)),
          ),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiIDVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          searchText: Schema.optionalKey(Schema.String),
          accessType: Schema.optionalKey(Schema.Literals(['internal', 'external'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionMetasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mode: Schema.optionalKey(Schema.Literal('public')) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base_api_id: Schema.optionalKey(Schema.String),
          base_api_version_name: Schema.optionalKey(Schema.String),
          new_version_name: Schema.optionalKey(Schema.String),
          set_default: Schema.optionalKey(Schema.Boolean),
          body: (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mode: Schema.optionalKey(Schema.Literal('public')), apiID: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
          const M1 = TykVendorExtensionSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisOasApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          body: (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisOasApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTykApisOasApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          upstreamURL: Schema.optionalKey(Schema.String),
          listenPath: Schema.optionalKey(Schema.String),
          customDomain: Schema.optionalKey(Schema.String),
          allowList: Schema.optionalKey(BooleanQueryParamSchema),
          validateRequest: Schema.optionalKey(BooleanQueryParamSchema),
          mockResponse: Schema.optionalKey(BooleanQueryParamSchema),
          authentication: Schema.optionalKey(BooleanQueryParamSchema),
          body: Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiID: Schema.String, mode: Schema.optionalKey(Schema.Literal('public')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          searchText: Schema.optionalKey(Schema.String),
          accessType: Schema.optionalKey(Schema.Literals(['internal', 'external'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionMetasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mode: Schema.optionalKey(Schema.Literal('public')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOasImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upstreamURL: Schema.optionalKey(Schema.String),
          listenPath: Schema.optionalKey(Schema.String),
          customDomain: Schema.optionalKey(Schema.String),
          allowList: Schema.optionalKey(BooleanQueryParamSchema),
          validateRequest: Schema.optionalKey(BooleanQueryParamSchema),
          mockResponse: Schema.optionalKey(BooleanQueryParamSchema),
          authentication: Schema.optionalKey(BooleanQueryParamSchema),
          base_api_id: Schema.optionalKey(Schema.String),
          base_api_version_name: Schema.optionalKey(Schema.String),
          new_version_name: Schema.optionalKey(Schema.String),
          set_default: Schema.optionalKey(Schema.Boolean),
          openapi: Schema.String.check(Schema.isPattern(/^3\.0\.\d(-.+)?$/)),
          info: Schema.suspend(() => Info),
          externalDocs: Schema.optionalKey(Schema.suspend(() => ExternalDocumentation)),
          servers: Schema.optionalKey(Schema.Array(Schema.suspend(() => Server))),
          security: Schema.optionalKey(Schema.Array(Schema.suspend(() => SecurityRequirement))),
          tags: Schema.optionalKey(
            Schema.Array(Schema.suspend(() => Tag)).check(Schema.isUnique()),
          ),
          paths: Schema.suspend(() => Paths),
          components: Schema.optionalKey(Schema.suspend(() => Components)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykMcps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          ApiModifyKeySuccessSchema,
          (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcpsApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
          const M1 = TykVendorExtensionSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykMcpsApiID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          body: (() => {
            const M0 = Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema
            const M1 = TykVendorExtensionSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykMcpsApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwksApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwks: t.procedure
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.Literal('detailed')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([APIAllCertificateBasicsSchema, APIAllCertificatesSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykCerts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(APICertificateStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykCertsCertID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ certID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CertsCertificateMetaSchema,
          Schema.NullOr(Schema.Array(CertsCertificateMetaSchema)),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCertsCertID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ certID: Schema.String, org_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykDebug: t.procedure
    .input(Schema.toStandardSchemaV1(TraceRequestSchema))
    .output(Schema.toStandardSchemaV1(TraceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeys: t.procedure.output(Schema.toStandardSchemaV1(ApiAllKeysSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hashed: Schema.optionalKey(Schema.Boolean),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1712895619] }),
          ),
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] }),
          ),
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
          oauth_keys: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['edge', 'edge-eu']],
            }),
          ),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hashed: Schema.optionalKey(Schema.Boolean), keyID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          suppress_reset: Schema.optionalKey(Schema.Literal('1')),
          hashed: Schema.optionalKey(Schema.Boolean),
          keyID: Schema.String,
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1712895619] }),
          ),
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] }),
          ),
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
          oauth_keys: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['edge', 'edge-eu']],
            }),
          ),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          suppress_reset: Schema.optionalKey(Schema.Literal('1')),
          hashed: Schema.optionalKey(Schema.Boolean),
          keyID: Schema.String,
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1712895619] }),
          ),
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] }),
          ),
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
          oauth_keys: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['edge', 'edge-eu']],
            }),
          ),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hashed: Schema.optionalKey(Schema.Boolean), keyID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SessionStateSchema))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPolicyKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyID: Schema.String,
          apply_policies: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          policy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPreview: t.procedure
    .input(Schema.toStandardSchemaV1(SessionStateSchema))
    .output(Schema.toStandardSchemaV1(SessionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NewClientRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, keyName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(NewClientRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          keyName: Schema.String,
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewClientRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthClientsApiIDKeyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, keyName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyNameRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, keyName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(NewClientRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyNameTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          keyName: Schema.String,
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          PaginatedOAuthClientTokensSchema,
          Schema.NullOr(Schema.Array(OAuthClientTokenSchema)),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApisAppID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appID: Schema.String, orgID: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthClientsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(NewClientRequestSchema))
    .output(Schema.toStandardSchemaV1(NewClientRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthRefreshKeyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ keyName: Schema.String, api_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthRevoke: t.procedure
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthRevokeAll: t.procedure
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.Literal('lapsed') })))
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ApiAllKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgID: Schema.optionalKey(Schema.String), keyID: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_rights: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Struct({
                  allowed_urls: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Array(
                        Schema.Struct({
                          methods: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  ),
                  api_id: Schema.optionalKey(Schema.String),
                  api_name: Schema.optionalKey(Schema.String),
                  limit: Schema.optionalKey(
                    Schema.Struct({
                      per: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      quota_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      quota_remaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      quota_renewal_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      throttle_interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      throttle_retry_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  versions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                }),
              ),
            ),
          ),
          alias: Schema.optionalKey(Schema.String),
          allowance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apply_policies: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          date_created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          enable_detailed_recording: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(Schema.String),
          meta_data: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          org_id: Schema.optionalKey(Schema.String),
          per: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quota_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quota_renewal_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quota_renews: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          throttle_interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          throttle_retry_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOrgKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reset_quota: Schema.optionalKey(Schema.Literal('1')),
          keyID: Schema.String,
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1712895619] }),
          ),
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] }),
          ),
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
          oauth_keys: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['edge', 'edge-eu']],
            }),
          ),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOrgKeysKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyID: Schema.String,
          reset_quota: Schema.optionalKey(Schema.Literal('1')),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1712895619] }),
          ),
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1710302206'] }),
          ),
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
          oauth_keys: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['edge', 'edge-eu']],
            }),
          ),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOrgKeysKeyID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPolicies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(PolicySchema))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPoliciesPolID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ polID: Schema.String })))
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykPoliciesPolID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          polID: Schema.String,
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
          hmac_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1655965189'] }),
          ),
          max_query_depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [-1] }),
          ),
          meta_data: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
          ),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [3600] }),
          ),
          rate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          smoothing: Schema.optionalKey(RateLimitSmoothingSchema),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          throttle_interval: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [-1] }),
          ),
          throttle_retry_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [-1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykPoliciesPolID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ polID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiModifyKeySuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block: Schema.optionalKey(Schema.Boolean) })))
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReloadGroup: t.procedure
    .output(Schema.toStandardSchemaV1(ApiStatusMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ oasVersion: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(OASSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
