import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure.output(v.array(PortainerTeamMembershipSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamMemberships: t.procedure
    .input(TeammembershipsTeamMembershipCreatePayloadSchema)
    .output(PortainerTeamMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembershipsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Role: v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'Role for the user inside the team (1 for leader and 2 for regular member)',
          ),
          v.metadata({ examples: [1] }),
        ),
        TeamID: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Team identifier'),
          v.metadata({ examples: [1] }),
        ),
        UserID: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('User identifier'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(PortainerTeamMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembershipsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
