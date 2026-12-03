import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectTemplateCompactSchema,
  TeamAddUserRequestSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
} from '../components'

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Create a team',
    description: 'Creates a team within the current workspace.',
    successStatus: 201,
    successDescription: 'Successfully created a new team.',
  })
  .input(
    v.object({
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
      data: v.optional(TeamRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TeamResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeams = os
  .route({
    method: 'PUT',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Update a team',
    description: 'Updates a team within the current workspace.',
    successDescription: 'Successfully updated the team.',
  })
  .input(
    v.object({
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
      data: v.optional(TeamRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TeamResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGid = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}',
    tags: ['Teams'],
    summary: 'Get a team',
    description: 'Returns the full record for a single team.',
    successDescription: 'Successfully retrieved the record for a single team.',
  })
  .input(
    v.object({
      team_gid: v.string(),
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
  .output(v.partial(v.object({ data: TeamResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidAddUser = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/addUser',
    tags: ['Teams'],
    summary: 'Add a user to a team',
    description:
      'The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.\n\nReturns the complete team membership record for the newly added user.',
    successDescription: 'Successfully added user to the team.',
  })
  .input(
    v.object({
      team_gid: v.string(),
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
      data: v.optional(TeamAddUserRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TeamMembershipCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidProjectTemplates = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/project_templates',
    tags: ['Project templates'],
    summary: "Get a team's project templates",
    description:
      'Returns the compact project template records for all project templates in the team.',
    successDescription: "Successfully retrieved the requested team's project templates.",
  })
  .input(
    v.object({
      team_gid: v.string(),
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
  .output(v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidProjects = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/projects',
    tags: ['Projects'],
    summary: "Get a team's projects",
    description: 'Returns the compact project records for all projects in the team.',
    successDescription: "Successfully retrieved the requested team's projects.",
  })
  .input(
    v.object({
      team_gid: v.string(),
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
      archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidProjects = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/projects',
    tags: ['Projects'],
    summary: 'Create a project in a team',
    description:
      'Creates a project shared with the given team.\n\nReturns the full record of the newly created project.',
    successStatus: 201,
    successDescription: 'Successfully created the specified project.',
  })
  .input(
    v.object({
      team_gid: v.string(),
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
      data: v.optional(ProjectRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidRemoveUser = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/removeUser',
    tags: ['Teams'],
    summary: 'Remove a user from a team',
    description:
      'The user making this call must be a member of the team in order to remove themselves or others.',
    successStatus: 204,
    successDescription: 'Returns an empty data record',
  })
  .input(
    v.object({
      team_gid: v.string(),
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
      data: v.optional(TeamRemoveUserRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidTeamMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get memberships from a team',
    description: 'Returns the compact team memberships for the team.',
    successDescription: "Successfully retrieved the requested team's memberships.",
  })
  .input(
    v.object({
      team_gid: v.string(),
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
  .output(v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidUsers = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/users',
    tags: ['Users'],
    summary: 'Get users in a team',
    description:
      'Returns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
    successDescription:
      'Returns the user records for all the members of the team, including guests and limited access users',
  })
  .input(
    v.object({
      team_gid: v.string(),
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
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(UserCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
