import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      password: z.string().exactOptional(),
      nonce: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      app_metadata: z.object({}).exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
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
    z.object({
      provider: z.string().regex(/^[a-zA-Z0-9]+$/),
      scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
      redirect_to: z.url().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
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
  .input(z.object({ identityId: z.uuid() }))
  .output(z.object({}))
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
    z.array(
      z.object({
        client: z
          .object({
            id: z.uuid().meta({ description: 'Unique client identifier' }).exactOptional(),
            name: z
              .string()
              .meta({ description: 'Human-readable name of the client application' })
              .exactOptional(),
            uri: z
              .url()
              .meta({ description: "URL of the client application's homepage" })
              .exactOptional(),
            logo_uri: z
              .url()
              .meta({ description: "URL of the client application's logo" })
              .exactOptional(),
          })
          .meta({ description: 'OAuth client details' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({ description: 'List of scopes granted to this client' })
          .exactOptional(),
        granted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when grant was authorized' })
          .exactOptional(),
      }),
    ),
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
  .input(z.object({ client_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
