import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          team: v.string(),
          user: v.string(),
          workspace: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      v.object({
        team_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: TeamMembershipCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
