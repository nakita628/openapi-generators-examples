import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamMembershipCompactSchema } from '../components'

export const getTeamMemberships = os
  .route({
    method: 'GET',
    path: '/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get team memberships',
    description: 'Returns compact team membership records.',
    successDescription: 'Successfully retrieved the requested team memberships.',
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
      'team?': type('string'),
      'user?': type('string'),
      'workspace?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamMembershipsTeamMembershipGid = os
  .route({
    method: 'GET',
    path: '/team_memberships/{team_membership_gid}',
    tags: ['Team memberships'],
    summary: 'Get a team membership',
    description: 'Returns the complete team membership record for a single team membership.',
    successDescription: 'Successfully retrieved the requested team membership.',
  })
  .input(
    type({
      team_membership_gid: type('string'),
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
  .output(type({ 'data?': TeamMembershipCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
