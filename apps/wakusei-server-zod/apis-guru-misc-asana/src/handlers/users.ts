import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AsanaNamedResourceSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get multiple users',
    description:
      'Returns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
    successDescription: 'Successfully retrieved the requested user records.',
  })
  .input(
    z.object({
      workspace: z.string().exactOptional(),
      team: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGid = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}',
    tags: ['Users'],
    summary: 'Get a user',
    description: 'Returns the full user record for the single user with the provided ID.',
    successDescription: 'Returns the user specified.',
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidFavorites = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/favorites',
    tags: ['Users'],
    summary: "Get a user's favorites",
    description:
      "Returns all of a user's favorites in the given workspace, of the given type.\nResults are given in order (The same order as Asana's sidebar).",
    successDescription: "Returns the specified user's favorites.",
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      resource_type: z
        .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
        .default('project'),
      workspace: z.string(),
    }),
  )
  .output(z.object({ data: z.array(AsanaNamedResourceSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidTeamMemberships = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get memberships from a user',
    description: 'Returns the compact team membership records for the user.',
    successDescription: "Successfully retrieved the requested users's memberships.",
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      workspace: z.string(),
    }),
  )
  .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidTeams = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/teams',
    tags: ['Teams'],
    summary: 'Get teams for a user',
    description: 'Returns the compact records for all teams to which the given user is assigned.',
    successDescription:
      'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      organization: z.string(),
    }),
  )
  .output(z.object({ data: z.array(TeamCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidUserTaskList = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/user_task_list',
    tags: ['User task lists'],
    summary: "Get a user's task list",
    description: "Returns the full record for a user's task list.",
    successDescription: "Successfully retrieved the user's task list.",
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      workspace: z.string(),
    }),
  )
  .output(z.object({ data: UserTaskListCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidWorkspaceMemberships = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/workspace_memberships',
    tags: ['Workspace memberships'],
    summary: 'Get workspace memberships for a user',
    description: 'Returns the compact workspace membership records for the user.',
    successDescription: "Successfully retrieved the requested user's workspace memberships.",
  })
  .input(
    z.object({
      user_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
