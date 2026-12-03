import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchemaSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    summary: 'Fetch the latest user account information.',
    successDescription: "User's account information.",
  })
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['user'],
    summary: 'Update certain properties of the current user account.',
    successDescription: "User's updated account information.",
  })
  .input(
    type({
      'email?': 'string.email',
      'phone?': 'string',
      'password?': 'string',
      'nonce?': 'string',
      'data?': type({}),
      'app_metadata?': type({}),
      'channel?': "'sms' | 'whatsapp'",
    }),
  )
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserIdentitiesAuthorize = os
  .route({
    method: 'GET',
    path: '/user/identities/authorize',
    tags: ['user'],
    summary:
      'Links an OAuth identity to an existing user. Redirects to an external OAuth provider.',
  })
  .input(
    type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'redirect_to?': type('string.url'),
      'code_challenge_method?': type("'plain' | 's256'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserIdentitiesIdentityId = os
  .route({
    method: 'DELETE',
    path: '/user/identities/{identityId}',
    tags: ['user'],
    summary: 'Unlinks an identity from the current user.',
    successDescription: "User's account data.",
  })
  .input(type({ identityId: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserOauthGrants = os
  .route({
    method: 'GET',
    path: '/user/oauth/grants',
    tags: ['user', 'oauth-server'],
    summary: 'List OAuth grants',
    description:
      'Retrieves a list of all OAuth grants that the authenticated user has authorized. Only available when OAuth server is enabled.\n',
    successDescription: "List of user's OAuth grants",
  })
  .output(
    type(
      type({
        'client?': type({
          'id?': type('string.uuid').describe('Unique client identifier'),
          'name?': type('string').describe('Human-readable name of the client application'),
          'uri?': type('string.url').describe("URL of the client application's homepage"),
          'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        }).describe('OAuth client details'),
        'scopes?': type('string[]').describe('List of scopes granted to this client'),
        'granted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when grant was authorized'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserOauthGrants = os
  .route({
    method: 'DELETE',
    path: '/user/oauth/grants',
    tags: ['user', 'oauth-server'],
    summary: 'Revoke OAuth grant',
    description:
      "Revokes the user's OAuth grant for a specific client. This will: - Mark the consent as revoked - Delete all active sessions associated with this OAuth client - Invalidate all refresh tokens for those sessions\nOnly available when OAuth server is enabled.\n",
    successStatus: 204,
    successDescription: 'Grant successfully revoked',
  })
  .input(type({ client_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
