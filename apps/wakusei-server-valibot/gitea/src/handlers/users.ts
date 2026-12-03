import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      q: v.optional(v.string()),
      uid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(UserSchema), ok: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['user'],
    summary: 'Get a user',
    successDescription: 'User',
  })
  .input(v.object({ username: v.string() }))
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
    v.object({
      username: v.string(),
      'only-performed-by': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ActivitySchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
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
  .input(v.object({ username: v.string(), target: v.string() }))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(GPGKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHeatmap = os
  .route({
    method: 'GET',
    path: '/users/{username}/heatmap',
    tags: ['user'],
    summary: "Get a user's heatmap",
    successDescription: 'UserHeatmapData',
  })
  .input(v.object({ username: v.string() }))
  .output(v.array(UserHeatmapDataSchema))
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
    v.object({
      username: v.string(),
      fingerprint: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PublicKeySchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameOrgsOrgPermissions = os
  .route({
    method: 'GET',
    path: '/users/{username}/orgs/{org}/permissions',
    tags: ['organization'],
    summary: 'Get user permissions in organization',
    successDescription: 'OrganizationPermissions',
  })
  .input(v.object({ username: v.string(), org: v.string() }))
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
    v.object({
      username: v.string(),
      state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ProjectSchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(RepositorySchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(RepositorySchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(RepositorySchema))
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
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(AccessTokenSchema))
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
    v.object({
      username: v.string(),
      name: v.string(),
      scopes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.metadata({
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
          }),
        ),
      ),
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
  .input(v.object({ username: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
