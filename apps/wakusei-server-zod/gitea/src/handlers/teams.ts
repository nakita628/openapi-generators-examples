import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      can_create_org_repo: z
        .boolean()
        .meta({ description: 'Whether the team can create repositories in the organization' })
        .exactOptional(),
      description: z.string().meta({ description: 'The description of the team' }).exactOptional(),
      includes_all_repositories: z
        .boolean()
        .meta({
          description: 'Whether the team has access to all repositories in the organization',
        })
        .exactOptional(),
      name: z.string(),
      permission: RepoWritePermissionSchema.meta({
        description: 'All units have this permission (read/write/admin)',
      }).exactOptional(),
      units: z
        .array(z.string())
        .meta({
          description:
            'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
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
        })
        .exactOptional(),
      units_map: z
        .record(z.string(), z.string())
        .meta({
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
        })
        .exactOptional(),
      visibility: TeamVisibilitySchema.meta({
        description:
          'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
      }).exactOptional(),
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const getTeamsIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members',
    tags: ['organization'],
    summary: "List a team's members",
    successDescription: 'UserList',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const getTeamsIdMembersUsername = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members/{username}',
    tags: ['organization'],
    summary: 'List a particular member of team',
    successDescription: 'User',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const getTeamsIdReposOrgRepo = os
  .route({
    method: 'GET',
    path: '/teams/{id}/repos/{org}/{repo}',
    tags: ['organization'],
    summary: 'List a particular repo of team',
    successDescription: 'Repository',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
