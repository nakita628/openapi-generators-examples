import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        password: v.string(),
        nonce: v.string(),
        data: v.object({}),
        app_metadata: v.object({}),
        channel: v.picklist(['sms', 'whatsapp']),
      }),
    ),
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
    v.object({
      provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
      redirect_to: v.optional(v.pipe(v.string(), v.url())),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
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
  .input(
    v.object({
      identityId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.array(
      v.partial(
        v.object({
          client: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Unique client identifier'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Human-readable name of the client application'),
                ),
                uri: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("URL of the client application's homepage"),
                ),
                logo_uri: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("URL of the client application's logo"),
                ),
              }),
            ),
            v.description('OAuth client details'),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description('List of scopes granted to this client'),
          ),
          granted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp when grant was authorized'),
          ),
        }),
      ),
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
  .input(
    v.object({
      client_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
