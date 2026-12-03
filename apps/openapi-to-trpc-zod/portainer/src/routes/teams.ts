import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PortainerTeamMembershipSchema,
  PortainerTeamSchema,
  TeamsTeamCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      z.object({
        onlyLedTeams: z.boolean().exactOptional(),
        environmentId: z.int().exactOptional(),
      }),
    )
    .output(z.array(PortainerTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(TeamsTeamCreatePayloadSchema)
    .output(PortainerTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        Name: z
          .string()
          .meta({ description: 'Name', examples: ['developers'] })
          .exactOptional(),
      }),
    )
    .output(PortainerTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsIdMemberships: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(PortainerTeamMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
