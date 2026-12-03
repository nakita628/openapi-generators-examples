import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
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
      'data?': TeamRequestSchema,
    }),
  )
  .output(type({ 'data?': TeamResponseSchema }))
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
    type({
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
      'data?': TeamRequestSchema,
    }),
  )
  .output(type({ 'data?': TeamResponseSchema }))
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
    type({
      team_gid: type('string'),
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
  .output(type({ 'data?': TeamResponseSchema }))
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
    type({
      team_gid: type('string'),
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
      'data?': TeamAddUserRequestSchema,
    }),
  )
  .output(type({ 'data?': TeamMembershipCompactSchema }))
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
    type({
      team_gid: type('string'),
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
  .output(type({ 'data?': type(ProjectTemplateCompactSchema).array() }))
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
    type({
      team_gid: type('string'),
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
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': type(ProjectCompactSchema).array() }))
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
    type({
      team_gid: type('string'),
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
      'data?': ProjectRequestSchema,
    }),
  )
  .output(type({ 'data?': ProjectResponseSchema }))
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
    type({
      team_gid: type('string'),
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
      'data?': TeamRemoveUserRequestSchema,
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      team_gid: type('string'),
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
  .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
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
    type({
      team_gid: type('string'),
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
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(UserCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
