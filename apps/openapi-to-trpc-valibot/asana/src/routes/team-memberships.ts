import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NextPageSchema, TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      v.object({
        team_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
      }),
    )
    .output(v.partial(v.object({ data: TeamMembershipCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          team: v.string(),
          user: v.string(),
          workspace: v.string(),
          opt_fields: v.array(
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
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ data: v.array(TeamMembershipCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
