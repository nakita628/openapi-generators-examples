import { os } from '@orpc/server'
import { type } from 'arktype'
import { NextPageSchema, TeamMembershipCompactSchema } from '../components'

export const getTeamMembershipsTeamMembershipGid = os
  .route({
    method: 'GET',
    path: '/team_memberships/{team_membership_gid}',
    tags: ['Team memberships'],
    summary: 'Get a team membership',
    description:
      '<b>Required scope: </b><code>team_memberships:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n</table>\n\nReturns the complete team membership record for a single team membership.',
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
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'is_admin' | 'is_guest' | 'is_limited_access' | 'team' | 'team.name' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': TeamMembershipCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamMemberships = os
  .route({
    method: 'GET',
    path: '/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get team memberships',
    description:
      '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns compact team membership records.',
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
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'team?': type('string'),
      'user?': type('string'),
      'workspace?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({ 'data?': type(TeamMembershipCompactSchema).array(), 'next_page?': NextPageSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
