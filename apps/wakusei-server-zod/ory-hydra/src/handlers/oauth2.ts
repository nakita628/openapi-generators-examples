import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeviceAuthorizationSchema,
  JSONRawMessageSchema,
  JsonWebKeySetSchema,
  NullDurationSchema,
  OAuth2ClientSchema,
  OAuth2TokenExchangeSchema,
} from '../components'

export const getOauth2Auth = os
  .route({
    method: 'GET',
    path: '/oauth2/auth',
    tags: ['oAuth2'],
    summary: 'OAuth 2.0 Authorize Endpoint',
    description:
      'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries at https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2DeviceAuth = os
  .route({
    method: 'POST',
    path: '/oauth2/device/auth',
    tags: ['oAuth2'],
    summary: 'The OAuth 2.0 Device Authorize Endpoint',
    description:
      'This endpoint is not documented here because you should never use your own implementation to perform OAuth2 flows.\nOAuth2 is a very popular protocol and a library for your programming language will exist.\n\nTo learn more about this flow please refer to the specification: https://tools.ietf.org/html/rfc8628',
    successDescription: 'deviceAuthorization',
  })
  .output(DeviceAuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2DeviceVerify = os
  .route({
    method: 'GET',
    path: '/oauth2/device/verify',
    tags: ['oAuth2'],
    summary: 'OAuth 2.0 Device Verification Endpoint',
    description:
      'This is the device user verification endpoint. The user is redirected here when trying to log in using the device flow.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Register = os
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
  .output(OAuth2ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RegisterId = os
  .route({
    method: 'GET',
    path: '/oauth2/register/{id}',
    tags: ['oidc'],
    summary: 'Get OAuth2 Client using OpenID Dynamic Client Registration',
    description:
      "This endpoint behaves like the administrative counterpart (`getOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.",
    successDescription: 'oAuth2Client',
  })
  .input(z.object({ id: z.string() }))
  .output(OAuth2ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOauth2RegisterId = os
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
    z.object({
      id: z.string(),
      access_token_strategy: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
        })
        .exactOptional(),
      allowed_cors_origins: z
        .array(z.string())
        .meta({
          description:
            "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
        })
        .exactOptional(),
      audience: z
        .array(z.string())
        .meta({
          description:
            'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
          examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
        })
        .exactOptional(),
      authorization_code_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      authorization_code_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
      authorization_code_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
      backchannel_logout_session_required: z
        .boolean()
        .meta({
          description:
            'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
        })
        .exactOptional(),
      backchannel_logout_uri: z
        .string()
        .meta({
          description:
            'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
        })
        .exactOptional(),
      client_credentials_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
        })
        .exactOptional(),
      client_name: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
        })
        .exactOptional(),
      client_secret: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
        })
        .exactOptional(),
      client_secret_expires_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
        })
        .exactOptional(),
      client_uri: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
        })
        .exactOptional(),
      contacts: z
        .array(z.string())
        .meta({
          description:
            'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
          examples: ['help@example.org'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
        })
        .exactOptional(),
      device_authorization_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      device_authorization_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
      device_authorization_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
      frontchannel_logout_session_required: z
        .boolean()
        .meta({
          description:
            'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
        })
        .exactOptional(),
      frontchannel_logout_uri: z
        .string()
        .meta({
          description:
            'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
        })
        .exactOptional(),
      grant_types: z
        .array(z.string())
        .meta({
          description:
            'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
        })
        .exactOptional(),
      implicit_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      implicit_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
      jwks: JsonWebKeySetSchema.exactOptional(),
      jwks_uri: z
        .string()
        .meta({
          description:
            "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
        })
        .exactOptional(),
      jwt_bearer_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      logo_uri: z
        .string()
        .meta({
          description: "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
        })
        .exactOptional(),
      metadata: JSONRawMessageSchema.exactOptional(),
      owner: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
        })
        .exactOptional(),
      policy_uri: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
        })
        .exactOptional(),
      post_logout_redirect_uris: z
        .array(z.string())
        .meta({
          description:
            "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
        })
        .exactOptional(),
      redirect_uris: z
        .array(z.string())
        .meta({
          description:
            'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
          examples: ['http://mydomain/oauth/callback'],
        })
        .exactOptional(),
      refresh_token_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
      refresh_token_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
      refresh_token_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
      registration_access_token: z
        .string()
        .meta({
          description:
            'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
        })
        .exactOptional(),
      registration_client_uri: z
        .string()
        .meta({
          description:
            'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
        })
        .exactOptional(),
      request_object_signing_alg: z
        .string()
        .meta({
          description:
            'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
        })
        .exactOptional(),
      request_uris: z
        .array(z.string())
        .meta({
          description:
            'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
        })
        .exactOptional(),
      response_types: z
        .array(z.string())
        .meta({
          description:
            'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
          examples: ['scope1 scope-2 scope.3 scope:4'],
        })
        .exactOptional(),
      sector_identifier_uri: z
        .string()
        .meta({
          description:
            'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
        })
        .exactOptional(),
      skip_consent: z
        .boolean()
        .meta({
          description:
            'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
        })
        .exactOptional(),
      skip_logout_consent: z
        .boolean()
        .meta({
          description:
            'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
        })
        .exactOptional(),
      subject_type: z
        .string()
        .meta({
          description:
            'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
        })
        .exactOptional(),
      token_endpoint_auth_method: z
        .string()
        .default('client_secret_basic')
        .meta({
          description:
            'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
        })
        .exactOptional(),
      token_endpoint_auth_signing_alg: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
        })
        .exactOptional(),
      tos_uri: z
        .string()
        .meta({
          description:
            'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
        })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
        })
        .exactOptional(),
      userinfo_signed_response_alg: z
        .string()
        .meta({
          description:
            'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
        })
        .exactOptional(),
    }),
  )
  .output(OAuth2ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauth2RegisterId = os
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Revoke = os
  .route({
    method: 'POST',
    path: '/oauth2/revoke',
    tags: ['oAuth2'],
    summary: 'Revoke OAuth 2.0 Access or Refresh Token',
    description:
      'Revoking a token (both access and refresh) means that the tokens will be invalid. A revoked access token can no\nlonger be used to make access requests, and a revoked refresh token can no longer be used to refresh an access token.\nRevoking a refresh token also invalidates the access token that was created with it. A token may only be revoked by\nthe client the token was generated for.',
    successDescription:
      'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2SessionsLogout = os
  .route({
    method: 'GET',
    path: '/oauth2/sessions/logout',
    tags: ['oidc'],
    summary: 'OpenID Connect Front- and Back-channel Enabled Logout',
    description:
      'This endpoint initiates and completes user logout at the Ory OAuth2 & OpenID provider and initiates OpenID Connect Front- / Back-channel logout:\n\nhttps://openid.net/specs/openid-connect-frontchannel-1_0.html\nhttps://openid.net/specs/openid-connect-backchannel-1_0.html\n\nBack-channel logout is performed asynchronously and does not affect logout flow.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Token = os
  .route({
    method: 'POST',
    path: '/oauth2/token',
    tags: ['oAuth2'],
    summary: 'The OAuth 2.0 Token Endpoint',
    description:
      'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries here https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
    successDescription: 'oAuth2TokenExchange',
  })
  .output(OAuth2TokenExchangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
