import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActivitySchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
} from '../components'

export const getTeamsId = os
  .route({
    method: 'GET',
    path: '/teams/{id}',
    tags: ['organization'],
    summary: 'Get a team',
    successDescription: 'Team',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsId = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}',
    tags: ['organization'],
    summary: 'Delete a team',
    successStatus: 204,
    successDescription: 'team deleted',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsId = os
  .route({
    method: 'PATCH',
    path: '/teams/{id}',
    tags: ['organization'],
    summary: 'Edit a team',
    successDescription: 'Team',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'can_create_org_repo?': type('boolean').describe(
        'Whether the team can create repositories in the organization',
      ),
      'description?': type('string').describe('The description of the team'),
      'includes_all_repositories?': type('boolean').describe(
        'Whether the team has access to all repositories in the organization',
      ),
      name: type('string'),
      'permission?': RepoWritePermissionSchema.describe(
        'All units have this permission (read/write/admin)',
      ),
      'units?': type('string[]').describe(
        'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
      ),
      'units_map?': type({ '[string]': 'string' }),
      'visibility?': TeamVisibilitySchema.describe(
        'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
      ),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdActivitiesFeeds = os
  .route({
    method: 'GET',
    path: '/teams/{id}/activities/feeds',
    tags: ['organization'],
    summary: "List a team's activity feeds",
    successDescription: 'ActivityFeedsList',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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

export const getTeamsIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members',
    tags: ['organization'],
    summary: "List a team's members",
    successDescription: 'UserList',
  })
  .input(
    type({
      id: type('string')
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdMembersUsername = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members/{username}',
    tags: ['organization'],
    summary: 'List a particular member of team',
    successDescription: 'User',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      username: type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsIdMembersUsername = os
  .route({
    method: 'PUT',
    path: '/teams/{id}/members/{username}',
    tags: ['organization'],
    summary: 'Add a team member',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      username: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsIdMembersUsername = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}/members/{username}',
    tags: ['organization'],
    summary: 'Remove a team member',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      username: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdRepos = os
  .route({
    method: 'GET',
    path: '/teams/{id}/repos',
    tags: ['organization'],
    summary: "List a team's repos",
    successDescription: 'RepositoryList',
  })
  .input(
    type({
      id: type('string')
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
  .output(type(RepositorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdReposOrgRepo = os
  .route({
    method: 'GET',
    path: '/teams/{id}/repos/{org}/{repo}',
    tags: ['organization'],
    summary: 'List a particular repo of team',
    successDescription: 'Repository',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      org: type('string'),
      repo: type('string'),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsIdReposOrgRepo = os
  .route({
    method: 'PUT',
    path: '/teams/{id}/repos/{org}/{repo}',
    tags: ['organization'],
    summary: 'Add a repository to a team',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      org: type('string'),
      repo: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsIdReposOrgRepo = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}/repos/{org}/{repo}',
    tags: ['organization'],
    summary: 'Remove a repository from a team',
    description:
      'This does not delete the repository, it only removes the repository from the team.',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      org: type('string'),
      repo: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
