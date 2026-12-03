import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'q?': type('string'),
      'uid?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(UserSchema).array(), 'ok?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['user'],
    summary: 'Get a user',
    successDescription: 'User',
  })
  .input(type({ username: type('string') }))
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
    type({
      username: type('string'),
      'only-performed-by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ActivitySchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UserSchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UserSchema).array())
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
  .input(type({ username: type('string'), target: type('string') }))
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(GPGKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHeatmap = os
  .route({
    method: 'GET',
    path: '/users/{username}/heatmap',
    tags: ['user'],
    summary: "Get a user's heatmap",
    successDescription: 'UserHeatmapData',
  })
  .input(type({ username: type('string') }))
  .output(type(UserHeatmapDataSchema).array())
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
    type({
      username: type('string'),
      'fingerprint?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PublicKeySchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(OrganizationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameOrgsOrgPermissions = os
  .route({
    method: 'GET',
    path: '/users/{username}/orgs/{org}/permissions',
    tags: ['organization'],
    summary: 'Get user permissions in organization',
    successDescription: 'OrganizationPermissions',
  })
  .input(type({ username: type('string'), org: type('string') }))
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
    type({
      username: type('string'),
      'state?': type("'open' | 'closed' | 'all'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ProjectSchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RepositorySchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RepositorySchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RepositorySchema).array())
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AccessTokenSchema).array())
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
  .input(type({ username: type('string'), name: type('string'), 'scopes?': type('string[]') }))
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
  .input(type({ username: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
