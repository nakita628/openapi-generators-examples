import { os } from '@orpc/server'
import * as z from 'zod'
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
      team: z.string().exactOptional(),
      user: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }))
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
    z.object({
      team_membership_gid: z.string(),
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
  .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
