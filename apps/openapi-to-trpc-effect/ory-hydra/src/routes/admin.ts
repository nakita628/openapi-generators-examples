import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AcceptOAuth2ConsentRequestSessionSchema,
  IntrospectedOAuth2TokenSchema,
  JSONRawMessageSchema,
  JsonPatchDocumentSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  NullDurationSchema,
  OAuth2ClientSchema,
  OAuth2ConsentRequestSchema,
  OAuth2ConsentSessionsSchema,
  OAuth2LoginRequestSchema,
  OAuth2LogoutRequestSchema,
  OAuth2RedirectToSchema,
  TrustOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuersSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          client_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OAuth2ClientSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminClients: t.procedure
    .input(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          access_token_strategy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
            }),
          ),
          allowed_cors_origins: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
            }),
          ),
          audience: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
              jsonSchemaExamples: [
                'https://mydomain.com/api/users, https://mydomain.com/api/posts',
              ],
            }),
          ),
          authorization_code_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          authorization_code_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          authorization_code_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
          backchannel_logout_session_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
            }),
          ),
          backchannel_logout_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
            }),
          ),
          client_credentials_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
            }),
          ),
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
            }),
          ),
          client_secret_expires_at: Schema.optionalKey(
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
                  'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
              }),
          ),
          client_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
              jsonSchemaExamples: ['help@example.org'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
            }),
          ),
          device_authorization_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          device_authorization_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          device_authorization_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
          frontchannel_logout_session_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
            }),
          ),
          frontchannel_logout_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
            }),
          ),
          implicit_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          implicit_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          jwks: Schema.optionalKey(JsonWebKeySetSchema),
          jwks_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
            }),
          ),
          jwt_bearer_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          logo_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
            }),
          ),
          metadata: Schema.optionalKey(JSONRawMessageSchema),
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
            }),
          ),
          policy_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
            }),
          ),
          post_logout_redirect_uris: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
              jsonSchemaExamples: ['http://mydomain/oauth/callback'],
            }),
          ),
          refresh_token_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          refresh_token_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          refresh_token_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
          registration_access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
            }),
          ),
          registration_client_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
            }),
          ),
          request_object_signing_alg: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
            }),
          ),
          request_uris: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
              jsonSchemaExamples: ['scope1 scope-2 scope.3 scope:4'],
            }),
          ),
          sector_identifier_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
            }),
          ),
          skip_consent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
            }),
          ),
          skip_logout_consent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
            }),
          ),
          subject_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
            }),
          ),
          token_endpoint_auth_method: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('client_secret_basic')),
          ).annotate({
            description:
              'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
          }),
          token_endpoint_auth_signing_alg: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
            }),
          ),
          tos_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
            }),
          ),
          userinfo_signed_response_alg: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: JsonPatchDocumentSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminClientsIdLifespans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          authorization_code_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          authorization_code_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          authorization_code_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
          client_credentials_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          device_authorization_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          device_authorization_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          device_authorization_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
          implicit_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          implicit_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          jwt_bearer_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          refresh_token_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
          refresh_token_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
          refresh_token_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminClientsIdSecretsRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminClientsIdSecretsRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminKeysSet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })))
    .output(Schema.toStandardSchemaV1(JsonWebKeySetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminKeysSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          keys: Schema.optionalKey(
            Schema.Array(JsonWebKeySchema).annotate({
              description:
                'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonWebKeySetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminKeysSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          alg: Schema.String.annotate({
            description:
              'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
          }),
          kid: Schema.String.annotate({
            description: 'JSON Web Key ID\n\nThe Key ID of the key to be created.',
          }),
          use: Schema.String.annotate({
            description:
              'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonWebKeySetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminKeysSet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminKeysSetKid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })))
    .output(Schema.toStandardSchemaV1(JsonWebKeySetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminKeysSetKid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          kid: Schema.String,
          alg: Schema.String.annotate({
            description:
              'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
            jsonSchemaExamples: ['RS256'],
          }),
          crv: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P-256'] })),
          d: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
              ],
            }),
          ),
          dp: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
              ],
            }),
          ),
          dq: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
              ],
            }),
          ),
          e: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AQAB'] })),
          k: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GawgguFyGrWKav7AX4VKUg'] }),
          ),
          kty: Schema.String.annotate({
            description:
              'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
            jsonSchemaExamples: ['RSA'],
          }),
          n: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
              ],
            }),
          ),
          p: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
              ],
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
              ],
            }),
          ),
          qi: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
              ],
            }),
          ),
          use: Schema.String.annotate({
            description:
              'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
            jsonSchemaExamples: ['sig'],
          }),
          x: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'],
            }),
          ),
          x5c: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
            }),
          ),
          y: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonWebKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminKeysSetKid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthRequestsConsent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ConsentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsConsentAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consent_challenge: Schema.String,
          context: Schema.optionalKey(JSONRawMessageSchema),
          grant_access_token_audience: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
            }),
          ),
          grant_scope: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
            }),
          ),
          remember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
            }),
          ),
          remember_for: Schema.optionalKey(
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
                  'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
              }),
          ),
          session: Schema.optionalKey(AcceptOAuth2ConsentRequestSessionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsConsentReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consent_challenge: Schema.String,
          error: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
            }),
          ),
          error_debug: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
            }),
          ),
          error_description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the error in a human readable format.',
            }),
          ),
          error_hint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hint to help resolve the error.' }),
          ),
          status_code: Schema.optionalKey(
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
                  'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsDeviceAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_challenge: Schema.String,
          user_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthRequestsLogin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2LoginRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLoginAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login_challenge: Schema.String,
          acr: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
            }),
          ),
          amr: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
            }),
          ),
          context: Schema.optionalKey(JSONRawMessageSchema),
          extend_session_lifespan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
            }),
          ),
          force_subject_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
            }),
          ),
          identity_provider_session_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
            }),
          ),
          remember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
            }),
          ),
          remember_for: Schema.optionalKey(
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
                  'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
              }),
          ),
          subject: Schema.String.annotate({
            description: 'Subject is the user ID of the end-user that authenticated.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLoginReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login_challenge: Schema.String,
          error: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
            }),
          ),
          error_debug: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
            }),
          ),
          error_description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the error in a human readable format.',
            }),
          ),
          error_hint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hint to help resolve the error.' }),
          ),
          status_code: Schema.optionalKey(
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
                  'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthRequestsLogout: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2LogoutRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLogoutAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2RedirectToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLogoutReject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthSessionsConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          subject: Schema.String,
          login_session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2ConsentSessionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauth2AuthSessionsConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String),
          client: Schema.optionalKey(Schema.String),
          consent_request_id: Schema.optionalKey(Schema.String),
          all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauth2AuthSessionsLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String),
          sid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOauth2Introspect: t.procedure
    .output(Schema.toStandardSchemaV1(IntrospectedOAuth2TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauth2Tokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTrustGrantsJwtBearerIssuers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTrustGrantsJwtBearerIssuers: t.procedure
    .input(Schema.toStandardSchemaV1(TrustOAuth2JwtGrantIssuerSchema))
    .output(Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTrustGrantsJwtBearerIssuersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminTrustGrantsJwtBearerIssuersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
