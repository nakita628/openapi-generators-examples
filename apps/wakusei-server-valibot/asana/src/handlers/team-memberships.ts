import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      team_membership_gid: v.string(),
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
          v.array(
            v.picklist([
              'is_admin',
              'is_guest',
              'is_limited_access',
              'team',
              'team.name',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TeamMembershipCompactSchema })))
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      team: v.optional(v.string()),
      user: v.optional(v.string()),
      workspace: v.optional(v.string()),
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
          v.array(
            v.picklist([
              'is_admin',
              'is_guest',
              'is_limited_access',
              'offset',
              'path',
              'team',
              'team.name',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(TeamMembershipCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
