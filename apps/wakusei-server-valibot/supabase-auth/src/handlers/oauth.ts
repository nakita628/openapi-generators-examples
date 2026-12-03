import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      client_name: v.pipe(
        v.string(),
        v.description('Human-readable name of the client application'),
      ),
      client_uri: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description("URL of the client application's homepage"),
        ),
      ),
      logo_uri: v.optional(
        v.pipe(v.pipe(v.string(), v.url()), v.description("URL of the client application's logo")),
      ),
      redirect_uris: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description('Array of redirect URIs used by the client (maximum 10)'),
      ),
      client_type: v.optional(
        v.pipe(
          v.picklist(['public', 'confidential']),
          v.description(
            "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          ),
        ),
      ),
      token_endpoint_auth_method: v.optional(
        v.pipe(
          v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
          v.description(
            "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          ),
        ),
      ),
      grant_types: v.optional(
        v.pipe(
          v.array(v.picklist(['authorization_code', 'refresh_token'])),
          v.description(
            'OAuth grant types the client will use (defaults to both if not specified)',
          ),
        ),
      ),
      response_types: v.optional(
        v.pipe(
          v.array(v.literal('code')),
          v.description('OAuth response types the client will use'),
        ),
      ),
      scope: v.optional(v.pipe(v.string(), v.description('Space-separated list of scope values'))),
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
    v.partial(
      v.object({
        access_token: v.pipe(v.string(), v.description('The access token')),
        token_type: v.pipe(
          v.string(),
          v.description('Type of token issued'),
          v.metadata({ examples: ['Bearer'] }),
        ),
        expires_in: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Lifetime in seconds of the access token'),
        ),
        refresh_token: v.pipe(v.string(), v.description('Refresh token (if applicable)')),
        scope: v.pipe(v.string(), v.description('Authorized scopes')),
      }),
    ),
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
    v.object({
      response_type: v.literal('code'),
      client_id: v.string(),
      redirect_uri: v.pipe(v.string(), v.url()),
      scope: v.optional(v.string()),
      state: v.optional(v.string()),
      code_challenge: v.string(),
      code_challenge_method: v.literal('S256'),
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
  .input(v.object({ authorization_id: v.string() }))
  .output(
    v.partial(
      v.object({
        authorization_id: v.string(),
        redirect_uri: v.pipe(v.string(), v.url()),
        client: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            name: v.string(),
            uri: v.pipe(v.string(), v.url()),
            logo_uri: v.pipe(v.string(), v.url()),
          }),
        ),
        user: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            email: v.pipe(v.string(), v.email()),
          }),
        ),
        scope: v.string(),
      }),
    ),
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
    v.object({
      authorization_id: v.string(),
      action: v.pipe(
        v.picklist(['approve', 'deny']),
        v.description('Whether to approve or deny the authorization'),
      ),
    }),
  )
  .output(v.partial(v.object({ redirect_url: v.pipe(v.string(), v.url()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
