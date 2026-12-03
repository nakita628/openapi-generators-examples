import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccessTokenSchema,
  ActivitySchema,
  GPGKeySchema,
  OrganizationPermissionsSchema,
  OrganizationSchema,
  ProjectSchema,
  PublicKeySchema,
  RepositorySchema,
  UserHeatmapDataSchema,
  UserSchema,
} from '../components'

export const getUsersSearch = os
  .route({
    method: 'GET',
    path: '/users/search',
    tags: ['user'],
    summary: 'Search for users',
    successDescription: 'SearchResults of a successful search',
  })
  .input(
    z.object({
      q: z.string().exactOptional(),
      uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserSchema).exactOptional(), ok: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['user'],
    summary: 'Get a user',
    successDescription: 'User',
  })
  .input(z.object({ username: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameActivitiesFeeds = os
  .route({
    method: 'GET',
    path: '/users/{username}/activities/feeds',
    tags: ['user'],
    summary: "List a user's activity feeds",
    successDescription: 'ActivityFeedsList',
  })
  .input(
    z.object({
      username: z.string(),
      'only-performed-by': z.stringbool().exactOptional(),
      date: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ActivitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFollowers = os
  .route({
    method: 'GET',
    path: '/users/{username}/followers',
    tags: ['user'],
    summary: "List the given user's followers",
    successDescription: 'UserList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFollowing = os
  .route({
    method: 'GET',
    path: '/users/{username}/following',
    tags: ['user'],
    summary: 'List the users that the given user is following',
    successDescription: 'UserList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFollowingTarget = os
  .route({
    method: 'GET',
    path: '/users/{username}/following/{target}',
    tags: ['user'],
    summary: 'Check if one user is following another user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ username: z.string(), target: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameGpgKeys = os
  .route({
    method: 'GET',
    path: '/users/{username}/gpg_keys',
    tags: ['user'],
    summary: "List the given user's GPG keys",
    successDescription: 'GPGKeyList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GPGKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHeatmap = os
  .route({
    method: 'GET',
    path: '/users/{username}/heatmap',
    tags: ['user'],
    summary: "Get a user's heatmap",
    successDescription: 'UserHeatmapData',
  })
  .input(z.object({ username: z.string() }))
  .output(z.array(UserHeatmapDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameKeys = os
  .route({
    method: 'GET',
    path: '/users/{username}/keys',
    tags: ['user'],
    summary: "List the given user's public keys",
    successDescription: 'PublicKeyList',
  })
  .input(
    z.object({
      username: z.string(),
      fingerprint: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameOrgs = os
  .route({
    method: 'GET',
    path: '/users/{username}/orgs',
    tags: ['organization'],
    summary: "List a user's organizations",
    successDescription: 'OrganizationList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameOrgsOrgPermissions = os
  .route({
    method: 'GET',
    path: '/users/{username}/orgs/{org}/permissions',
    tags: ['organization'],
    summary: 'Get user permissions in organization',
    successDescription: 'OrganizationPermissions',
  })
  .input(z.object({ username: z.string(), org: z.string() }))
  .output(OrganizationPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameProjects = os
  .route({
    method: 'GET',
    path: '/users/{username}/projects',
    tags: ['user'],
    summary: "List a user's projects",
    successDescription: 'ProjectList',
  })
  .input(
    z.object({
      username: z.string(),
      state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameRepos = os
  .route({
    method: 'GET',
    path: '/users/{username}/repos',
    tags: ['user'],
    summary: 'List the repos owned by the given user',
    successDescription: 'RepositoryList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameStarred = os
  .route({
    method: 'GET',
    path: '/users/{username}/starred',
    tags: ['user'],
    summary: 'The repos that the given user has starred',
    successDescription: 'RepositoryList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameSubscriptions = os
  .route({
    method: 'GET',
    path: '/users/{username}/subscriptions',
    tags: ['user'],
    summary: 'List the repositories watched by a user',
    successDescription: 'RepositoryList',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameTokens = os
  .route({
    method: 'GET',
    path: '/users/{username}/tokens',
    tags: ['user'],
    summary: "List the authenticated user's access tokens",
    successDescription: 'AccessTokenList represents a list of API access token.',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AccessTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUsernameTokens = os
  .route({
    method: 'POST',
    path: '/users/{username}/tokens',
    tags: ['user'],
    summary: 'Create an access token',
    successStatus: 201,
    successDescription: 'AccessToken represents an API access token.',
  })
  .input(
    z.object({
      username: z.string(),
      name: z.string(),
      scopes: z
        .array(z.string())
        .meta({
          examples: [
            [
              'all',
              'read:activitypub',
              'write:commitstatus',
              'read:issue',
              'write:misc',
              'read:notification',
              'read:organization',
              'read:package',
              'read:repository',
              'read:user',
            ],
          ],
        })
        .exactOptional(),
    }),
  )
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsernameTokensToken = os
  .route({
    method: 'DELETE',
    path: '/users/{username}/tokens/{token}',
    tags: ['user'],
    summary: 'delete an access token',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ username: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
