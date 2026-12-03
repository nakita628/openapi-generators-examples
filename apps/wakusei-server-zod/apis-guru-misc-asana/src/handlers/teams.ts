import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
      data: TeamRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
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
    z.object({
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
      data: TeamRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
      data: TeamAddUserRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
  .output(z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
      archived: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
      data: ProjectRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
      data: TeamRemoveUserRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
  .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }))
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
    z.object({
      team_gid: z.string(),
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
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
