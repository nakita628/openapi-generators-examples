import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      workspace: v.optional(v.string()),
      team: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(UserCompactSchema) })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UserResponseSchema })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      resource_type: v.optional(
        v.picklist(['portfolio', 'project', 'tag', 'task', 'user', 'project_template']),
        'project',
      ),
      workspace: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: v.array(AsanaNamedResourceSchema) })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      offset: v.optional(v.string()),
      workspace: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      offset: v.optional(v.string()),
      organization: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TeamCompactSchema) })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      workspace: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: UserTaskListCompactSchema })))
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
    v.object({
      user_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(WorkspaceMembershipCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
