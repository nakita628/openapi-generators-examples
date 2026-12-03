import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptOAuth2ConsentRequestSessionSchema,
  CreateVerifiableCredentialRequestBodySchema,
  DeviceAuthorizationSchema,
  HealthStatusSchema,
  IntrospectedOAuth2TokenSchema,
  JSONRawMessageSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  NullDurationSchema,
  OAuth2ClientSchema,
  OAuth2ConsentRequestSchema,
  OAuth2ConsentSessionsSchema,
  OAuth2LoginRequestSchema,
  OAuth2LogoutRequestSchema,
  OAuth2RedirectToSchema,
  OAuth2TokenExchangeSchema,
  OidcConfigurationSchema,
  OidcUserInfoSchema,
  TrustOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuersSchema,
  VerifiableCredentialResponseSchema,
} from './components'

export const contract = {
  getWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/.well-known/jwks.json',
      tags: ['wellknown'],
      summary: 'Discover Well-Known JSON Web Keys',
      description:
        'This endpoint returns JSON Web Keys required to verifying OpenID Connect ID Tokens and,\nif enabled, OAuth 2.0 JWT Access Tokens. This endpoint can be used with client libraries like\n[node-jwks-rsa](https://github.com/auth0/node-jwks-rsa) among others.\n\nAdding custom keys requires first creating a keyset via the createJsonWebKeySet operation,\nand then configuring the webfinger.jwks.broadcast_keys configuration value to include the keyset name.',
      successDescription: 'jsonWebKeySet',
    })
    .output(JsonWebKeySetSchema),
  getWellKnownOpenidConfiguration: oc
    .route({
      method: 'GET',
      path: '/.well-known/openid-configuration',
      tags: ['oidc'],
      summary: 'OpenID Connect Discovery',
      description:
        "A mechanism for an OpenID Connect Relying Party to discover the End-User's OpenID Provider and obtain information needed to interact with it, including its OAuth 2.0 endpoint locations.\n\nPopular libraries for OpenID Connect clients include oidc-client-js (JavaScript), go-oidc (Golang), and others.\nFor a full list of clients go here: https://openid.net/developers/certified/",
      successDescription: 'oidcConfiguration',
    })
    .output(OidcConfigurationSchema),
  getAdminClients: oc
    .route({
      method: 'GET',
      path: '/admin/clients',
      tags: ['oAuth2'],
      summary: 'List OAuth 2.0 Clients',
      description:
        'This endpoint lists all clients in the database, and never returns client secrets.\nAs a default it lists the first 100 clients.',
      successDescription: 'Paginated OAuth2 Client List Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        client_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.array(OAuth2ClientSchema)),
  postAdminClients: oc
    .route({
      method: 'POST',
      path: '/admin/clients',
      tags: ['oAuth2'],
      summary: 'Create OAuth 2.0 Client',
      description:
        'Create a new OAuth 2.0 client. If you pass `client_secret` the secret is used, otherwise a random secret\nis generated. The secret is echoed in the response. It is not possible to retrieve it later on.',
      successStatus: 201,
      successDescription: 'oAuth2Client',
    })
    .input(OAuth2ClientSchema)
    .output(OAuth2ClientSchema),
  getAdminClientsId: oc
    .route({
      method: 'GET',
      path: '/admin/clients/{id}',
      tags: ['oAuth2'],
      summary: 'Get an OAuth 2.0 Client',
      description:
        'Get an OAuth 2.0 client by its ID. This endpoint never returns the client secret.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      successDescription: 'oAuth2Client',
    })
    .input(v.object({ id: v.string() }))
    .output(OAuth2ClientSchema),
  putAdminClientsId: oc
    .route({
      method: 'PUT',
      path: '/admin/clients/{id}',
      tags: ['oAuth2'],
      summary: 'Set OAuth 2.0 Client',
      description:
        'Replaces an existing OAuth 2.0 Client with the payload you send. If you pass `client_secret` the secret is used,\notherwise the existing secret is used. Rotated secrets will be cleared if you pass a new `client_secret`.\n\nIf set, the secret is echoed in the response. It is not possible to retrieve it later on.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      successDescription: 'oAuth2Client',
    })
    .input(
      v.object({
        id: v.string(),
        access_token_strategy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
            ),
          ),
        ),
        allowed_cors_origins: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
            ),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
            ),
            v.metadata({
              examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
            }),
          ),
        ),
        authorization_code_grant_access_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_id_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        backchannel_logout_session_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
            ),
          ),
        ),
        backchannel_logout_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
            ),
          ),
        ),
        client_credentials_grant_access_token_lifespan: v.optional(NullDurationSchema),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
            ),
          ),
        ),
        client_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
            ),
          ),
        ),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
            ),
          ),
        ),
        client_secret_expires_at: v.optional(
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
              'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
            ),
          ),
        ),
        client_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
            ),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
            ),
            v.metadata({ examples: ['help@example.org'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
            ),
          ),
        ),
        device_authorization_grant_access_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_id_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        frontchannel_logout_session_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
            ),
          ),
        ),
        frontchannel_logout_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
            ),
          ),
        ),
        implicit_grant_access_token_lifespan: v.optional(NullDurationSchema),
        implicit_grant_id_token_lifespan: v.optional(NullDurationSchema),
        jwks: v.optional(JsonWebKeySetSchema),
        jwks_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
            ),
          ),
        ),
        jwt_bearer_grant_access_token_lifespan: v.optional(NullDurationSchema),
        logo_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
            ),
          ),
        ),
        metadata: v.optional(JSONRawMessageSchema),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
            ),
          ),
        ),
        policy_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
            ),
          ),
        ),
        post_logout_redirect_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
            ),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
            ),
            v.metadata({ examples: ['http://mydomain/oauth/callback'] }),
          ),
        ),
        refresh_token_grant_access_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_id_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        registration_access_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
            ),
          ),
        ),
        registration_client_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
            ),
          ),
        ),
        request_object_signing_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
            ),
          ),
        ),
        request_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
            ),
            v.metadata({ examples: ['scope1 scope-2 scope.3 scope:4'] }),
          ),
        ),
        sector_identifier_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
            ),
          ),
        ),
        skip_consent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
            ),
          ),
        ),
        skip_logout_consent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
            ),
          ),
        ),
        subject_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.optional(v.string(), 'client_secret_basic'),
            v.description(
              'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
            ),
          ),
        ),
        token_endpoint_auth_signing_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
            ),
          ),
        ),
        tos_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
            ),
          ),
        ),
        userinfo_signed_response_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
            ),
          ),
        ),
      }),
    )
    .output(OAuth2ClientSchema),
  deleteAdminClientsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/clients/{id}',
      tags: ['oAuth2'],
      summary: 'Delete OAuth 2.0 Client',
      description:
        'Delete an existing OAuth 2.0 Client by its ID.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.\n\nMake sure that this endpoint is well protected and only callable by first-party components.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ id: v.string() })),
  patchAdminClientsId: oc
    .route({
      method: 'PATCH',
      path: '/admin/clients/{id}',
      tags: ['oAuth2'],
      summary: 'Patch OAuth 2.0 Client',
      description:
        'Patch an existing OAuth 2.0 Client using JSON Patch. If you update\n`client_secret`, the secret will be updated and returned via the API. This is\nthe only time you will be able to retrieve the client secret. Passing a new\n`client_secret` will clear all rotated secrets.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      successDescription: 'oAuth2Client',
    })
    .input(v.object({ id: v.string() }))
    .output(OAuth2ClientSchema),
  putAdminClientsIdLifespans: oc
    .route({
      method: 'PUT',
      path: '/admin/clients/{id}/lifespans',
      tags: ['oAuth2'],
      summary: 'Set OAuth2 Client Token Lifespans',
      description:
        'Set lifespans of different token types issued for this OAuth 2.0 client. Does not modify other fields.',
      successDescription: 'oAuth2Client',
    })
    .input(
      v.object({
        id: v.string(),
        authorization_code_grant_access_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_id_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        client_credentials_grant_access_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_access_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_id_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        implicit_grant_access_token_lifespan: v.optional(NullDurationSchema),
        implicit_grant_id_token_lifespan: v.optional(NullDurationSchema),
        jwt_bearer_grant_access_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_access_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_id_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
      }),
    )
    .output(OAuth2ClientSchema),
  postAdminClientsIdSecretsRotate: oc
    .route({
      method: 'POST',
      path: '/admin/clients/{id}/secrets/rotate',
      tags: ['oAuth2'],
      summary: 'Rotate OAuth 2.0 Client Secret',
      description:
        "Rotates an OAuth 2.0 client's secrets. The old secret will remain valid for\nauthentication, allowing for zero-downtime secret rotations. A new secret\nwill be generated and returned in the response.\n\nUp to five rotated secrets are retained. Use the\n`deleteRotatedOAuth2ClientSecrets` endpoint to remove old rotated secrets\nwhen they are no longer needed.",
      successDescription: 'oAuth2Client',
    })
    .input(v.object({ id: v.string() }))
    .output(OAuth2ClientSchema),
  deleteAdminClientsIdSecretsRotate: oc
    .route({
      method: 'DELETE',
      path: '/admin/clients/{id}/secrets/rotate',
      tags: ['oAuth2'],
      summary: 'Delete Rotated OAuth 2.0 Client Secrets',
      description:
        'Removes all rotated secrets from an OAuth 2.0 client. This should be called after all services\nhave been updated to use the new secret and the old secrets are no longer needed.',
      successDescription: 'oAuth2Client',
    })
    .input(v.object({ id: v.string() }))
    .output(OAuth2ClientSchema),
  getAdminKeysSet: oc
    .route({
      method: 'GET',
      path: '/admin/keys/{set}',
      tags: ['jwk'],
      summary: 'Retrieve a JSON Web Key Set',
      description:
        'This endpoint can be used to retrieve JWK Sets stored in ORY Hydra.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      successDescription: 'jsonWebKeySet',
    })
    .input(v.object({ set: v.string() }))
    .output(JsonWebKeySetSchema),
  postAdminKeysSet: oc
    .route({
      method: 'POST',
      path: '/admin/keys/{set}',
      tags: ['jwk'],
      summary: 'Create JSON Web Key',
      description:
        'This endpoint is capable of generating JSON Web Key Sets for you. There are different strategies available, such as symmetric cryptographic keys (HS256, HS512) and asymmetric cryptographic keys (RS256, ECDSA). If the specified JSON Web Key Set does not exist, it will be created.\n\nIf the set already exists, the newly generated key is added to it and all existing keys are kept. This allows you to rotate keys: tokens signed with an older key in the set remain verifiable. Exception: when Ory Hydra is configured to use a Hardware Security Module (HSM), generating a key replaces the set, which then contains only the new key. To replace a set and all of its keys instead, use the `setJsonWebKeySet` operation (`PUT /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      successStatus: 201,
      successDescription: 'jsonWebKeySet',
    })
    .input(
      v.object({
        set: v.string(),
        alg: v.pipe(
          v.string(),
          v.description(
            'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
          ),
        ),
        kid: v.pipe(
          v.string(),
          v.description('JSON Web Key ID\n\nThe Key ID of the key to be created.'),
        ),
        use: v.pipe(
          v.string(),
          v.description(
            'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
          ),
        ),
      }),
    )
    .output(JsonWebKeySetSchema),
  putAdminKeysSet: oc
    .route({
      method: 'PUT',
      path: '/admin/keys/{set}',
      tags: ['jwk'],
      summary: 'Update a JSON Web Key Set',
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nThis operation replaces the entire JSON Web Key Set: keys that exist in the set but are not part of the request body are deleted. To add a newly generated key to the set while keeping the existing keys, use the `createJsonWebKeySet` operation (`POST /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      successDescription: 'jsonWebKeySet',
    })
    .input(
      v.object({
        set: v.string(),
        keys: v.optional(
          v.pipe(
            v.array(JsonWebKeySchema),
            v.description(
              'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
            ),
          ),
        ),
      }),
    )
    .output(JsonWebKeySetSchema),
  deleteAdminKeysSet: oc
    .route({
      method: 'DELETE',
      path: '/admin/keys/{set}',
      tags: ['jwk'],
      summary: 'Delete JSON Web Key Set',
      description:
        'Use this endpoint to delete a complete JSON Web Key Set and all the keys in that set.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ set: v.string() })),
  getAdminKeysSetKid: oc
    .route({
      method: 'GET',
      path: '/admin/keys/{set}/{kid}',
      tags: ['jwk'],
      summary: 'Get JSON Web Key',
      description:
        'This endpoint returns a singular JSON Web Key contained in a set. It is identified by the set and the specific key ID (kid).',
      successDescription: 'jsonWebKeySet',
    })
    .input(v.object({ set: v.string(), kid: v.string() }))
    .output(JsonWebKeySetSchema),
  putAdminKeysSetKid: oc
    .route({
      method: 'PUT',
      path: '/admin/keys/{set}/{kid}',
      tags: ['jwk'],
      summary: 'Set JSON Web Key',
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nWarning: the key is created or updated under the `kid` given in the request body. The `{kid}` path parameter exists for historical reasons only: it is ignored and not validated against the body.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      successDescription: 'jsonWebKey',
    })
    .input(
      v.object({
        set: v.string(),
        kid: v.string(),
        alg: v.pipe(
          v.string(),
          v.description(
            'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
          ),
          v.metadata({ examples: ['RS256'] }),
        ),
        crv: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P-256'] }))),
        d: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
              ],
            }),
          ),
        ),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
              ],
            }),
          ),
        ),
        dq: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
              ],
            }),
          ),
        ),
        e: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AQAB'] }))),
        k: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GawgguFyGrWKav7AX4VKUg'] }))),
        kty: v.pipe(
          v.string(),
          v.description(
            'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
          ),
          v.metadata({ examples: ['RSA'] }),
        ),
        n: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
              ],
            }),
          ),
        ),
        p: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
              ],
            }),
          ),
        ),
        q: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
              ],
            }),
          ),
        ),
        qi: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
              ],
            }),
          ),
        ),
        use: v.pipe(
          v.string(),
          v.description(
            'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
          ),
          v.metadata({ examples: ['sig'] }),
        ),
        x: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'] }),
          ),
        ),
        x5c: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
            ),
          ),
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'] }),
          ),
        ),
      }),
    )
    .output(JsonWebKeySchema),
  deleteAdminKeysSetKid: oc
    .route({
      method: 'DELETE',
      path: '/admin/keys/{set}/{kid}',
      tags: ['jwk'],
      summary: 'Delete JSON Web Key',
      description:
        'Use this endpoint to delete a single JSON Web Key.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A\nJWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses\nthis functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens),\nand allows storing user-defined keys as well.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ set: v.string(), kid: v.string() })),
  getAdminOauth2AuthRequestsConsent: oc
    .route({
      method: 'GET',
      path: '/admin/oauth2/auth/requests/consent',
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      successDescription: 'oAuth2ConsentRequest',
    })
    .input(v.object({ consent_challenge: v.string() }))
    .output(OAuth2ConsentRequestSchema),
  putAdminOauth2AuthRequestsConsentAccept: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/consent/accept',
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider includes additional information, such as session data for access and ID tokens, and if the\nconsent request should be used as basis for future requests.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      successDescription: 'oAuth2RedirectTo',
    })
    .input(
      v.object({
        consent_challenge: v.string(),
        context: v.optional(JSONRawMessageSchema),
        grant_access_token_audience: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
            ),
          ),
        ),
        grant_scope: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
            ),
          ),
        ),
        remember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
            ),
          ),
        ),
        remember_for: v.optional(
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
              'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
            ),
          ),
        ),
        session: v.optional(AcceptOAuth2ConsentRequestSessionSchema),
      }),
    )
    .output(OAuth2RedirectToSchema),
  putAdminOauth2AuthRequestsConsentReject: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/consent/reject',
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has not authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider must include a reason why the consent was not granted.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      successDescription: 'oAuth2RedirectTo',
    })
    .input(
      v.object({
        consent_challenge: v.string(),
        error: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
            ),
          ),
        ),
        error_debug: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
            ),
          ),
        ),
        error_description: v.optional(
          v.pipe(v.string(), v.description('Description of the error in a human readable format.')),
        ),
        error_hint: v.optional(
          v.pipe(v.string(), v.description('Hint to help resolve the error.')),
        ),
        status_code: v.optional(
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
              'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
            ),
          ),
        ),
      }),
    )
    .output(OAuth2RedirectToSchema),
  putAdminOauth2AuthRequestsDeviceAccept: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/device/accept',
      tags: ['oAuth2'],
      summary: 'Accepts a device grant user_code request',
      description: 'Accepts a device grant user_code request',
      successDescription: 'oAuth2RedirectTo',
    })
    .input(v.object({ device_challenge: v.string(), user_code: v.optional(v.string()) }))
    .output(OAuth2RedirectToSchema),
  getAdminOauth2AuthRequestsLogin: oc
    .route({
      method: 'GET',
      path: '/admin/oauth2/auth/requests/login',
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Login Request',
      description:
        'When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nPer default, the login provider is Ory itself. You may use a different login provider which needs to be a web-app\nyou write and host, and it must be able to authenticate ("show the subject a login screen")\na subject (in OAuth2 the proper name for subject is "resource owner").\n\nThe authentication challenge is appended to the login provider URL to which the subject\'s user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.',
      successDescription: 'oAuth2LoginRequest',
    })
    .input(v.object({ login_challenge: v.string() }))
    .output(OAuth2LoginRequestSchema),
  putAdminOauth2AuthRequestsLoginAccept: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/login/accept',
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Login Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has successfully authenticated and includes additional information such as\nthe subject's ID and if Ory should remember the subject's subject agent for future authentication attempts by setting\na cookie.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      successDescription: 'oAuth2RedirectTo',
    })
    .input(
      v.object({
        login_challenge: v.string(),
        acr: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
            ),
          ),
        ),
        amr: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
            ),
          ),
        ),
        context: v.optional(JSONRawMessageSchema),
        extend_session_lifespan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
            ),
          ),
        ),
        force_subject_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
            ),
          ),
        ),
        identity_provider_session_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
            ),
          ),
        ),
        remember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
            ),
          ),
        ),
        remember_for: v.optional(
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
              'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
            ),
          ),
        ),
        subject: v.pipe(
          v.string(),
          v.description('Subject is the user ID of the end-user that authenticated.'),
        ),
      }),
    )
    .output(OAuth2RedirectToSchema),
  putAdminOauth2AuthRequestsLoginReject: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/login/reject',
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Login Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has not authenticated and includes a reason why the authentication\nwas denied.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      successDescription: 'oAuth2RedirectTo',
    })
    .input(
      v.object({
        login_challenge: v.string(),
        error: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
            ),
          ),
        ),
        error_debug: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
            ),
          ),
        ),
        error_description: v.optional(
          v.pipe(v.string(), v.description('Description of the error in a human readable format.')),
        ),
        error_hint: v.optional(
          v.pipe(v.string(), v.description('Hint to help resolve the error.')),
        ),
        status_code: v.optional(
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
              'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
            ),
          ),
        ),
      }),
    )
    .output(OAuth2RedirectToSchema),
  getAdminOauth2AuthRequestsLogout: oc
    .route({
      method: 'GET',
      path: '/admin/oauth2/auth/requests/logout',
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Session Logout Request',
      description: 'Use this endpoint to fetch an Ory OAuth 2.0 logout request.',
      successDescription: 'oAuth2LogoutRequest',
    })
    .input(v.object({ logout_challenge: v.string() }))
    .output(OAuth2LogoutRequestSchema),
  putAdminOauth2AuthRequestsLogoutAccept: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/logout/accept',
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Session Logout Request',
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to confirm that logout request.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.',
      successDescription: 'oAuth2RedirectTo',
    })
    .input(v.object({ logout_challenge: v.string() }))
    .output(OAuth2RedirectToSchema),
  putAdminOauth2AuthRequestsLogoutReject: oc
    .route({
      method: 'PUT',
      path: '/admin/oauth2/auth/requests/logout/reject',
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Session Logout Request',
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to deny that logout request.\nNo HTTP request body is required.\n\nThe response is empty as the logout provider has to chose what action to perform next.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ logout_challenge: v.string() })),
  getAdminOauth2AuthSessionsConsent: oc
    .route({
      method: 'GET',
      path: '/admin/oauth2/auth/sessions/consent',
      tags: ['oAuth2'],
      summary: 'List OAuth 2.0 Consent Sessions of a Subject',
      description:
        "This endpoint lists all subject's granted consent sessions, including client and granted scope.\nIf the subject is unknown or has not granted any consent sessions yet, the endpoint returns an\nempty JSON array with status code 200 OK.",
      successDescription: 'oAuth2ConsentSessions',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(500n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        subject: v.string(),
        login_session_id: v.optional(v.string()),
      }),
    )
    .output(OAuth2ConsentSessionsSchema),
  deleteAdminOauth2AuthSessionsConsent: oc
    .route({
      method: 'DELETE',
      path: '/admin/oauth2/auth/sessions/consent',
      tags: ['oAuth2'],
      summary: 'Revoke OAuth 2.0 Consent Sessions of a Subject',
      description:
        "This endpoint revokes a subject's granted consent sessions and invalidates all\nassociated OAuth 2.0 Access Tokens. You may also only revoke sessions for a specific OAuth 2.0 Client ID.",
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(
      v.object({
        subject: v.optional(v.string()),
        client: v.optional(v.string()),
        consent_request_id: v.optional(v.string()),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  deleteAdminOauth2AuthSessionsLogin: oc
    .route({
      method: 'DELETE',
      path: '/admin/oauth2/auth/sessions/login',
      tags: ['oAuth2'],
      summary: 'Revokes OAuth 2.0 Login Sessions by either a Subject or a SessionID',
      description:
        'This endpoint invalidates authentication sessions. After revoking the authentication session(s), the subject\nhas to re-authenticate at the Ory OAuth2 Provider. This endpoint does not invalidate any tokens.\n\nIf you send the subject in a query param, all authentication sessions that belong to that subject are revoked.\nNo OpenID Connect Front- or Back-channel logout is performed in this case.\n\nAlternatively, you can send a SessionID via `sid` query param, in which case, only the session that is connected\nto that SessionID is revoked. OpenID Connect Back-channel logout is performed in this case.\n\nWhen using Ory for the identity provider, the login provider will also invalidate the session cookie.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ subject: v.optional(v.string()), sid: v.optional(v.string()) })),
  postAdminOauth2Introspect: oc
    .route({
      method: 'POST',
      path: '/admin/oauth2/introspect',
      tags: ['oAuth2'],
      summary: 'Introspect OAuth2 Access and Refresh Tokens',
      description:
        'The introspection endpoint allows to check if a token (both refresh and access) is active or not. An active token\nis neither expired nor revoked. If a token is active, additional information on the token will be included. You can\nset additional data for a token by setting `session.access_token` during the consent flow.',
      successDescription: 'introspectedOAuth2Token',
    })
    .output(IntrospectedOAuth2TokenSchema),
  deleteAdminOauth2Tokens: oc
    .route({
      method: 'DELETE',
      path: '/admin/oauth2/tokens',
      tags: ['oAuth2'],
      summary: 'Delete OAuth 2.0 Access Tokens from specific OAuth 2.0 Client',
      description:
        'This endpoint deletes OAuth2 access tokens issued to an OAuth 2.0 Client from the database.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ client_id: v.string() })),
  getAdminTrustGrantsJwtBearerIssuers: oc
    .route({
      method: 'GET',
      path: '/admin/trust/grants/jwt-bearer/issuers',
      tags: ['oAuth2'],
      summary: 'List Trusted OAuth2 JWT Bearer Grant Type Issuers',
      description: 'Use this endpoint to list all trusted JWT Bearer Grant Type Issuers.',
      successDescription: 'trustedOAuth2JwtGrantIssuers',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        issuer: v.optional(v.string()),
      }),
    )
    .output(TrustedOAuth2JwtGrantIssuersSchema),
  postAdminTrustGrantsJwtBearerIssuers: oc
    .route({
      method: 'POST',
      path: '/admin/trust/grants/jwt-bearer/issuers',
      tags: ['oAuth2'],
      summary: 'Trust OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to establish a trust relationship for a JWT issuer\nto perform JSON Web Token (JWT) Profile for OAuth 2.0 Client Authentication\nand Authorization Grants [RFC7523](https://datatracker.ietf.org/doc/html/rfc7523).',
      successStatus: 201,
      successDescription: 'trustedOAuth2JwtGrantIssuer',
    })
    .input(TrustOAuth2JwtGrantIssuerSchema)
    .output(TrustedOAuth2JwtGrantIssuerSchema),
  getAdminTrustGrantsJwtBearerIssuersId: oc
    .route({
      method: 'GET',
      path: '/admin/trust/grants/jwt-bearer/issuers/{id}',
      tags: ['oAuth2'],
      summary: 'Get Trusted OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to get a trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.',
      successDescription: 'trustedOAuth2JwtGrantIssuer',
    })
    .input(v.object({ id: v.string() }))
    .output(TrustedOAuth2JwtGrantIssuerSchema),
  deleteAdminTrustGrantsJwtBearerIssuersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/trust/grants/jwt-bearer/issuers/{id}',
      tags: ['oAuth2'],
      summary: 'Delete Trusted OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to delete trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.\n\nOnce deleted, the associated issuer will no longer be able to perform the JSON Web Token (JWT) Profile\nfor OAuth 2.0 Client Authentication and Authorization Grant.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ id: v.string() })),
  postCredentials: oc
    .route({
      method: 'POST',
      path: '/credentials',
      tags: ['oidc'],
      summary: 'Issues a Verifiable Credential',
      description:
        'This endpoint creates a verifiable credential that attests that the user\nauthenticated with the provided access token owns a certain public/private key\npair.\n\nMore information can be found at\nhttps://openid.net/specs/openid-connect-userinfo-vc-1_0.html.',
      successDescription: 'verifiableCredentialResponse',
    })
    .input(CreateVerifiableCredentialRequestBodySchema)
    .output(VerifiableCredentialResponseSchema),
  getHealthAlive: oc
    .route({
      method: 'GET',
      path: '/health/alive',
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Hydra is ready to accept connections.',
    })
    .output(HealthStatusSchema),
  getHealthReady: oc
    .route({
      method: 'GET',
      path: '/health/ready',
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Hydra, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Hydra is ready to accept requests.',
    })
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }))),
  getOauth2Auth: oc.route({
    method: 'GET',
    path: '/oauth2/auth',
    tags: ['oAuth2'],
    summary: 'OAuth 2.0 Authorize Endpoint',
    description:
      'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries at https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
  }),
  postOauth2DeviceAuth: oc
    .route({
      method: 'POST',
      path: '/oauth2/device/auth',
      tags: ['oAuth2'],
      summary: 'The OAuth 2.0 Device Authorize Endpoint',
      description:
        'This endpoint is not documented here because you should never use your own implementation to perform OAuth2 flows.\nOAuth2 is a very popular protocol and a library for your programming language will exist.\n\nTo learn more about this flow please refer to the specification: https://tools.ietf.org/html/rfc8628',
      successDescription: 'deviceAuthorization',
    })
    .output(DeviceAuthorizationSchema),
  getOauth2DeviceVerify: oc.route({
    method: 'GET',
    path: '/oauth2/device/verify',
    tags: ['oAuth2'],
    summary: 'OAuth 2.0 Device Verification Endpoint',
    description:
      'This is the device user verification endpoint. The user is redirected here when trying to log in using the device flow.',
  }),
  postOauth2Register: oc
    .route({
      method: 'POST',
      path: '/oauth2/register',
      tags: ['oidc'],
      summary: 'Register OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        'This endpoint behaves like the administrative counterpart (`createOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nPlease note that using this endpoint you are not able to choose the `client_secret` nor the `client_id` as those\nvalues will be server generated when specifying `token_endpoint_auth_method` as `client_secret_basic` or\n`client_secret_post`.\n\nThe `client_secret` will be returned in the response and you will not be able to retrieve it later on.\nWrite the secret down and keep it somewhere safe.',
      successStatus: 201,
      successDescription: 'oAuth2Client',
    })
    .input(OAuth2ClientSchema)
    .output(OAuth2ClientSchema),
  getOauth2RegisterId: oc
    .route({
      method: 'GET',
      path: '/oauth2/register/{id}',
      tags: ['oidc'],
      summary: 'Get OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        "This endpoint behaves like the administrative counterpart (`getOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.",
      successDescription: 'oAuth2Client',
    })
    .input(v.object({ id: v.string() }))
    .output(OAuth2ClientSchema),
  putOauth2RegisterId: oc
    .route({
      method: 'PUT',
      path: '/oauth2/register/{id}',
      tags: ['oidc'],
      summary: 'Set OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        "This endpoint behaves like the administrative counterpart (`setOAuth2Client`) but is capable of facing the\npublic internet directly to be used by third parties. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nThis feature is disabled per default. It can be enabled by a system administrator.\n\nIf you pass `client_secret` the secret is used, otherwise the existing secret is used. If set, the secret is echoed in the response.\nIt is not possible to retrieve it later on.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      successDescription: 'oAuth2Client',
    })
    .input(
      v.object({
        id: v.string(),
        access_token_strategy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
            ),
          ),
        ),
        allowed_cors_origins: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
            ),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
            ),
            v.metadata({
              examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
            }),
          ),
        ),
        authorization_code_grant_access_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_id_token_lifespan: v.optional(NullDurationSchema),
        authorization_code_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        backchannel_logout_session_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
            ),
          ),
        ),
        backchannel_logout_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
            ),
          ),
        ),
        client_credentials_grant_access_token_lifespan: v.optional(NullDurationSchema),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
            ),
          ),
        ),
        client_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
            ),
          ),
        ),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
            ),
          ),
        ),
        client_secret_expires_at: v.optional(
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
              'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
            ),
          ),
        ),
        client_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
            ),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
            ),
            v.metadata({ examples: ['help@example.org'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
            ),
          ),
        ),
        device_authorization_grant_access_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_id_token_lifespan: v.optional(NullDurationSchema),
        device_authorization_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        frontchannel_logout_session_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
            ),
          ),
        ),
        frontchannel_logout_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
            ),
          ),
        ),
        implicit_grant_access_token_lifespan: v.optional(NullDurationSchema),
        implicit_grant_id_token_lifespan: v.optional(NullDurationSchema),
        jwks: v.optional(JsonWebKeySetSchema),
        jwks_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
            ),
          ),
        ),
        jwt_bearer_grant_access_token_lifespan: v.optional(NullDurationSchema),
        logo_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
            ),
          ),
        ),
        metadata: v.optional(JSONRawMessageSchema),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
            ),
          ),
        ),
        policy_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
            ),
          ),
        ),
        post_logout_redirect_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
            ),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
            ),
            v.metadata({ examples: ['http://mydomain/oauth/callback'] }),
          ),
        ),
        refresh_token_grant_access_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_id_token_lifespan: v.optional(NullDurationSchema),
        refresh_token_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
        registration_access_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
            ),
          ),
        ),
        registration_client_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
            ),
          ),
        ),
        request_object_signing_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
            ),
          ),
        ),
        request_uris: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
            ),
            v.metadata({ examples: ['scope1 scope-2 scope.3 scope:4'] }),
          ),
        ),
        sector_identifier_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
            ),
          ),
        ),
        skip_consent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
            ),
          ),
        ),
        skip_logout_consent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
            ),
          ),
        ),
        subject_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.optional(v.string(), 'client_secret_basic'),
            v.description(
              'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
            ),
          ),
        ),
        token_endpoint_auth_signing_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
            ),
          ),
        ),
        tos_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
            ),
          ),
        ),
        userinfo_signed_response_alg: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
            ),
          ),
        ),
      }),
    )
    .output(OAuth2ClientSchema),
  deleteOauth2RegisterId: oc
    .route({
      method: 'DELETE',
      path: '/oauth2/register/{id}',
      tags: ['oidc'],
      summary:
        'Delete OAuth 2.0 Client using the OpenID Dynamic Client Registration Management Protocol',
      description:
        "This endpoint behaves like the administrative counterpart (`deleteOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
    })
    .input(v.object({ id: v.string() })),
  postOauth2Revoke: oc.route({
    method: 'POST',
    path: '/oauth2/revoke',
    tags: ['oAuth2'],
    summary: 'Revoke OAuth 2.0 Access or Refresh Token',
    description:
      'Revoking a token (both access and refresh) means that the tokens will be invalid. A revoked access token can no\nlonger be used to make access requests, and a revoked refresh token can no longer be used to refresh an access token.\nRevoking a refresh token also invalidates the access token that was created with it. A token may only be revoked by\nthe client the token was generated for.',
    successDescription:
      'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
  }),
  getOauth2SessionsLogout: oc.route({
    method: 'GET',
    path: '/oauth2/sessions/logout',
    tags: ['oidc'],
    summary: 'OpenID Connect Front- and Back-channel Enabled Logout',
    description:
      'This endpoint initiates and completes user logout at the Ory OAuth2 & OpenID provider and initiates OpenID Connect Front- / Back-channel logout:\n\nhttps://openid.net/specs/openid-connect-frontchannel-1_0.html\nhttps://openid.net/specs/openid-connect-backchannel-1_0.html\n\nBack-channel logout is performed asynchronously and does not affect logout flow.',
  }),
  postOauth2Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/token',
      tags: ['oAuth2'],
      summary: 'The OAuth 2.0 Token Endpoint',
      description:
        'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries here https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
      successDescription: 'oAuth2TokenExchange',
    })
    .output(OAuth2TokenExchangeSchema),
  getUserinfo: oc
    .route({
      method: 'GET',
      path: '/userinfo',
      tags: ['oidc'],
      summary: 'OpenID Connect Userinfo',
      description:
        "This endpoint returns the payload of the ID Token, including `session.id_token` values, of\nthe provided OAuth 2.0 Access Token's consent request.\n\nIn the case of authentication error, a WWW-Authenticate header might be set in the response\nwith more information about the error. See [the spec](https://datatracker.ietf.org/doc/html/rfc6750#section-3)\nfor more details about header format.",
      successDescription: 'oidcUserInfo',
    })
    .output(OidcUserInfoSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['metadata'],
      summary: 'Return Running Software Version.',
      description:
        'This endpoint returns the version of Ory Hydra.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Returns the Ory Hydra version.',
    })
    .output(
      v.partial(
        v.object({ version: v.pipe(v.string(), v.description('The version of Ory Hydra.')) }),
      ),
    ),
}
