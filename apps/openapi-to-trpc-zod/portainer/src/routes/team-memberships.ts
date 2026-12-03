import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure.output(z.array(PortainerTeamMembershipSchema)).query(() => {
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
      z.object({
        id: z.int(),
        Role: z
          .union([z.literal(1), z.literal(2)])
          .meta({
            description:
              'Role for the user inside the team (1 for leader and 2 for regular member)',
            examples: [1],
          }),
        TeamID: z.int().meta({ description: 'Team identifier', examples: [1] }),
        UserID: z.int().meta({ description: 'User identifier', examples: [1] }),
      }),
    )
    .output(PortainerTeamMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembershipsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
