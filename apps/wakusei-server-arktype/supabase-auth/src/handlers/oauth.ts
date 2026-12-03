import { os } from '@orpc/server'
import { type } from 'arktype'
import { OAuthClientSchemaSchema } from '../components'

export const postOauthClientsRegister = os
  .route({
    method: 'POST',
    path: '/oauth/clients/register',
    tags: ['oauth-server'],
    summary: 'Register a new OAuth client dynamically (public endpoint).',
    description:
      'Allows applications to register as OAuth clients with this server dynamically. This follows the OAuth 2.0 Dynamic Client Registration Protocol. Only available when OAuth server is enabled and dynamic registration is allowed (set `GOTRUE_OAUTH_SERVER_ENABLED=true` and `GOTRUE_OAUTH_SERVER_ALLOW_DYNAMIC_REGISTRATION=true` for self-hosted or enable both settings in Supabase Dashboard).\n',
    successStatus: 201,
    successDescription: 'OAuth client registered successfully',
  })
  .input(
    type({
      client_name: type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      redirect_uris: type('string.url[]').describe(
        'Array of redirect URIs used by the client (maximum 10)',
      ),
      'client_type?': type("'public' | 'confidential'").describe(
        "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      ),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      ),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client will use (defaults to both if not specified)'),
      'response_types?': type("'code'[]").describe('OAuth response types the client will use'),
      'scope?': type('string').describe('Space-separated list of scope values'),
    }),
  )
  .output(OAuthClientSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['oauth-server'],
    summary: 'OAuth 2.1 Token endpoint',
    description:
      'Issues access tokens in exchange for authorization codes or refresh tokens. Supports authorization_code and refresh_token grant types. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
    successDescription: 'Access token issued successfully',
  })
  .output(
    type({
      'access_token?': type('string').describe('The access token'),
      'token_type?': type('string').describe('Type of token issued'),
      'expires_in?': type('number.integer').describe('Lifetime in seconds of the access token'),
      'refresh_token?': type('string').describe('Refresh token (if applicable)'),
      'scope?': type('string').describe('Authorized scopes'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthAuthorize = os
  .route({
    method: 'GET',
    path: '/oauth/authorize',
    tags: ['oauth-server'],
    summary: 'OAuth 2.1 Authorization endpoint',
    description:
      'Initiates the OAuth authorization code flow. Redirects users to login and authorize the requesting application. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
  })
  .input(
    type({
      response_type: type("'code'"),
      client_id: type('string'),
      redirect_uri: type('string.url'),
      'scope?': type('string'),
      'state?': type('string'),
      code_challenge: type('string'),
      code_challenge_method: type("'S256'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthAuthorizationsAuthorizationId = os
  .route({
    method: 'GET',
    path: '/oauth/authorizations/{authorization_id}',
    tags: ['oauth-server'],
    summary: 'Get OAuth authorization details',
    description:
      'Retrieves details about a pending OAuth authorization request. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
    successDescription: 'Authorization details',
  })
  .input(type({ authorization_id: type('string') }))
  .output(
    type({
      'authorization_id?': 'string',
      'redirect_uri?': 'string.url',
      'client?': type({
        'id?': 'string.uuid',
        'name?': 'string',
        'uri?': 'string.url',
        'logo_uri?': 'string.url',
      }),
      'user?': type({ 'id?': 'string.uuid', 'email?': 'string.email' }),
      'scope?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorizationsAuthorizationIdConsent = os
  .route({
    method: 'POST',
    path: '/oauth/authorizations/{authorization_id}/consent',
    tags: ['oauth-server'],
    summary: 'Approve or deny OAuth authorization',
    description:
      'User approves or denies authorization to the OAuth client. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
    successDescription: 'Authorization consent processed',
  })
  .input(
    type({
      authorization_id: type('string'),
      action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
    }),
  )
  .output(type({ 'redirect_url?': 'string.url' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
