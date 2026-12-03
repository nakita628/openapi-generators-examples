import { os } from '@orpc/server'
import { type } from 'arktype'
import { TokenResponseSchema } from '../components'

export const postOauthLoginCallbackClientName = os
  .route({
    method: 'POST',
    path: '/oauth/login_callback/{client_name}',
    tags: ['user'],
    summary: 'login with oauth authorization flow',
    successDescription:
      'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
  })
  .input(type({ client_name: type('string'), 'code?': type('string'), 'state?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthConnectSlackCallback = os
  .route({
    method: 'POST',
    path: '/oauth/connect_slack_callback',
    tags: ['oauth'],
    summary: 'connect slack callback instance',
    successDescription: 'success message',
  })
  .input(type({ code: 'string', state: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthConnectSlackInstance = os
  .route({
    method: 'POST',
    path: '/oauth/connect_slack_instance',
    tags: ['oauth'],
    summary: 'connect slack instance (non-interactive; pre-minted bot token)',
    successDescription: 'status',
  })
  .input(
    type({
      bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
      team_id: 'string',
      team_name: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthConnectCallbackClientName = os
  .route({
    method: 'POST',
    path: '/oauth/connect_callback/{client_name}',
    tags: ['oauth'],
    summary: 'connect callback',
    successDescription: 'oauth token',
  })
  .input(
    type({
      client_name: type('string'),
      code: type('string'),
      state: type('string'),
      'params?': type({ '[string]': 'string' }).describe(
        "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
      ),
    }),
  )
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthListLogins = os
  .route({
    method: 'GET',
    path: '/oauth/list_logins',
    tags: ['oauth'],
    summary: 'list oauth logins',
    successDescription: 'list of oauth and saml login clients',
  })
  .output(
    type({
      oauth: type(type({ type: 'string', 'display_name?': 'string' })).array(),
      'saml?': 'string',
      'auto_login?': type('string').describe(
        'provider type to auto-redirect to on login (oauth key or "saml")',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthListConnects = os
  .route({
    method: 'GET',
    path: '/oauth/list_connects',
    tags: ['oauth'],
    summary: 'list oauth connects',
    successDescription: 'list of oauth connects clients',
  })
  .output(
    type(
      type({
        name: 'string',
        supports_client_credentials: 'boolean',
        supports_authorization_code: type('boolean').describe(
          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
        ),
        has_shared_credentials: type('boolean').describe(
          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
        ),
        shares_client_credentials: type('boolean').describe(
          "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthGetConnectClient = os
  .route({
    method: 'GET',
    path: '/oauth/get_connect/{client}',
    tags: ['oauth'],
    summary: 'get oauth connect',
    successDescription: 'get',
  })
  .input(type({ client: type('string') }))
  .output(
    type({
      'extra_params?': type({}),
      'scopes?': 'string[]',
      'grant_types?': 'string[]',
      'client_credentials_configured?': type('boolean').describe(
        'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthTestClientCredentials = os
  .route({
    method: 'POST',
    path: '/oauth/test_client_credentials',
    tags: ['oauth'],
    summary: "test an instance OAuth entry's client credentials",
    description:
      'Runs the client-credentials token exchange with an instance OAuth entry, saved or not. Superadmin only.',
    successDescription: 'the exchange returned a token',
  })
  .input(
    type({
      name: type('string').describe(
        'client name, the key of the entry in the instance OAuth setting',
      ),
      entry: type({}).describe('the entry as stored in the instance OAuth setting'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
