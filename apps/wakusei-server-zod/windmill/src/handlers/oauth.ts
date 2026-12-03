import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(
    z.object({
      client_name: z.string(),
      code: z.string().exactOptional(),
      state: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthConnectSlackCallback = os
  .route({
    method: 'POST',
    path: '/oauth/connect_slack_callback',
    tags: ['oauth'],
    summary: 'connect slack callback instance',
    successDescription: 'success message',
  })
  .input(z.object({ code: z.string(), state: z.string() }))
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
    z.object({
      bot_token: z
        .string()
        .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
      team_id: z.string(),
      team_name: z.string(),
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
    z.object({
      client_name: z.string(),
      code: z.string(),
      state: z.string(),
      params: z
        .record(z.string(), z.string())
        .meta({
          description:
            "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
        })
        .exactOptional(),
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
    z.object({
      oauth: z.array(z.object({ type: z.string(), display_name: z.string().exactOptional() })),
      saml: z.string().exactOptional(),
      auto_login: z
        .string()
        .meta({ description: 'provider type to auto-redirect to on login (oauth key or "saml")' })
        .exactOptional(),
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
    z.array(
      z.object({
        name: z.string(),
        supports_client_credentials: z.boolean(),
        supports_authorization_code: z
          .boolean()
          .meta({
            description:
              'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
          }),
        has_shared_credentials: z
          .boolean()
          .meta({
            description:
              'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
          }),
        shares_client_credentials: z
          .boolean()
          .meta({
            description:
              "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
          }),
      }),
    ),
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
  .input(z.object({ client: z.string() }))
  .output(
    z.object({
      extra_params: z.object({}).exactOptional(),
      scopes: z.array(z.string()).exactOptional(),
      grant_types: z.array(z.string()).exactOptional(),
      client_credentials_configured: z
        .boolean()
        .meta({
          description:
            'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
        })
        .exactOptional(),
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
    z.object({
      name: z
        .string()
        .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
      entry: z
        .object({})
        .meta({ description: 'the entry as stored in the instance OAuth setting' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
