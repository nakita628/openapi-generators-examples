import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NextPageSchema, TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      z.object({
        team_membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'is_admin',
              'is_guest',
              'is_limited_access',
              'team',
              'team.name',
              'user',
              'user.name',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMemberships: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        team: z.string().exactOptional(),
        user: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
