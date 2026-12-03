import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DeletedObjectSchema,
  OAuthApplicationSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
} from '../components'

const t = initTRPC.create()

export const oauthApplicationsRouter = t.router({
  getOauthApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('+created_at'))),
          name_query: Schema.optionalKey(Schema.String),
          client_id_metadata_document: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
            }),
          ),
          client_id_metadata_document_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
              jsonSchemaExamples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'An array of redirect URIs of the new OAuth application',
            }),
          ),
          callback_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description: 'The callback URL of the new OAuth application',
              jsonSchemaDeprecated: true,
            }),
          ),
          scopes: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('profile email')))
            .annotate({
              description:
                "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
              jsonSchemaExamples: ['profile email public_metadata'],
            }),
          consent_screen_enabled: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description: 'True to enable a consent screen to display in the authentication flow.',
            }),
          pkce_required: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
            }),
          audience_uri: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            }),
          ),
          token_exchange_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            }),
          ),
          adopt_audience_resource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            }),
          ),
          device_authorization_grant_enabled: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
            }),
          public: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthApplicationWithSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthApplicationsOauthApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuthApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthApplicationsOauthApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauthApplicationsOauthApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_application_id: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The new name of the OAuth application.\nMax length: 256',
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'An array of redirect URIs of the new OAuth application',
            }),
          ),
          callback_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description: 'The new callback URL of the OAuth application',
              jsonSchemaDeprecated: true,
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
              jsonSchemaExamples: ['profile email offline_access public_metadata private_metadata'],
            }),
          ),
          consent_screen_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
            }),
          ),
          pkce_required: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
            }),
          ),
          audience_uri: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            }),
          ),
          token_exchange_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            }),
          ),
          adopt_audience_resource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            }),
          ),
          device_authorization_grant_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
            }),
          ),
          public: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOauthApplicationsOauthApplicationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuthApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRotateSecret: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuthApplicationWithSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRevokeToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_application_id: Schema.String,
          token: Schema.String.annotate({
            description:
              'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsAccessTokensVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The access token to verify.',
              jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
            }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The access token to verify. This is deprecated, use `access_token` instead.',
              jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              object: Schema.Literal('clerk_idp_oauth_access_token').annotate({
                jsonSchemaExamples: ['clerk_idp_oauth_access_token'],
              }),
              id: Schema.String.check(Schema.isPattern(/^oat_[0-9A-Fa-f]{32}$/)).annotate({
                jsonSchemaExamples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'],
              }),
              client_id: Schema.String.annotate({
                jsonSchemaExamples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
              }),
              subject: Schema.String.check(Schema.isPattern(/^user_\w{27}$/)).annotate({
                jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
              }),
              scopes: Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['read', 'write']],
              }),
              aud: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The audiences of the access token. Omitted when no audience is set.',
                  jsonSchemaExamples: [['https://api.example.com']],
                }),
              ),
              act: Schema.optionalKey(
                Schema.Struct({
                  iss: Schema.optionalKey(Schema.String),
                  sub: Schema.String,
                  act: Schema.optionalKey(
                    Schema.Struct({ iss: Schema.optionalKey(Schema.String), sub: Schema.String }),
                  ),
                }).annotate({
                  description:
                    'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
                  jsonSchemaExamples: [
                    {
                      iss: 'https://clerk.example.com',
                      sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                      act: {
                        iss: 'https://clerk.example.com',
                        sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                      },
                    },
                  ],
                }),
              ),
              org_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The default organization of the grant. Omitted when the grant has none.',
                }),
              ),
              granted_orgs: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    name: Schema.String,
                  }),
                ).annotate({
                  description:
                    'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
                }),
              ),
              revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              revocation_reason: Schema.NullOr(Schema.String).annotate({
                jsonSchemaExamples: ['Revoked by user'],
              }),
              expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              expiration: Schema.NullOr(Schema.Number).annotate({
                jsonSchemaExamples: [1716883200],
              }),
              created_at: Schema.Number.annotate({ jsonSchemaExamples: [1716883200] }),
              updated_at: Schema.Number.annotate({ jsonSchemaExamples: [1716883200] }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'object',
                  'id',
                  'client_id',
                  'subject',
                  'scopes',
                  'aud',
                  'act',
                  'org_id',
                  'granted_orgs',
                  'revoked',
                  'revocation_reason',
                  'expired',
                  'expiration',
                  'created_at',
                  'updated_at',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              active: Schema.Literal(false).annotate({
                description: 'Indicates that a JWT access token is not active (expired)',
                jsonSchemaExamples: [false],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['active'].includes(key)),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
