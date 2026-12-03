import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeviceAuthorizationSchema,
  JSONRawMessageSchema,
  JsonWebKeySetSchema,
  NullDurationSchema,
  OAuth2ClientSchema,
  OAuth2TokenExchangeSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2Auth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2DeviceAuth: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceAuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2DeviceVerify: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Register: t.procedure
    .input(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RegisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOauth2RegisterId: t.procedure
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
  deleteOauth2RegisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Revoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2SessionsLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Token: t.procedure
    .output(Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
