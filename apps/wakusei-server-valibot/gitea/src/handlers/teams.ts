import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      can_create_org_repo: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the team can create repositories in the organization'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
      includes_all_repositories: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the team has access to all repositories in the organization'),
        ),
      ),
      name: v.string(),
      permission: v.optional(
        v.pipe(
          RepoWritePermissionSchema,
          v.description('All units have this permission (read/write/admin)'),
        ),
      ),
      units: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
          ),
          v.metadata({
            examples: [
              [
                'repo.code',
                'repo.issues',
                'repo.ext_issues',
                'repo.wiki',
                'repo.pulls',
                'repo.releases',
                'repo.projects',
                'repo.ext_wiki',
              ],
            ],
            deprecated: true,
          }),
        ),
      ),
      units_map: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.metadata({
            examples: [
              {
                'repo.code': 'read',
                'repo.ext_issues': 'none',
                'repo.ext_wiki': 'none',
                'repo.issues': 'write',
                'repo.projects': 'none',
                'repo.pulls': 'owner',
                'repo.releases': 'none',
                'repo.wiki': 'admin',
              },
            ],
          }),
        ),
      ),
      visibility: v.optional(
        v.pipe(
          TeamVisibilitySchema,
          v.description(
            'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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

export const getTeamsIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members',
    tags: ['organization'],
    summary: "List a team's members",
    successDescription: 'UserList',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
  .output(v.array(UserSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
  .output(v.array(RepositorySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      org: v.string(),
      repo: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      org: v.string(),
      repo: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      org: v.string(),
      repo: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
