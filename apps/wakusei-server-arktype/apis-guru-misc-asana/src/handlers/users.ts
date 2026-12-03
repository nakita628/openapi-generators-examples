import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'workspace?': type('string'),
      'team?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(UserCompactSchema).array() }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': UserResponseSchema }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      resource_type: type("'portfolio' | 'project' | 'tag' | 'task' | 'user' | 'project_template'"),
      workspace: type('string'),
    }),
  )
  .output(type({ 'data?': type(AsanaNamedResourceSchema).array() }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      workspace: type('string'),
    }),
  )
  .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      organization: type('string'),
    }),
  )
  .output(type({ 'data?': type(TeamCompactSchema).array() }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      workspace: type('string'),
    }),
  )
  .output(type({ 'data?': UserTaskListCompactSchema }))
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
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(WorkspaceMembershipCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
