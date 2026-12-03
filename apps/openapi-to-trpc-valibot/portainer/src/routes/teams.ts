import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PortainerTeamMembershipSchema,
  PortainerTeamSchema,
  TeamsTeamCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      v.partial(
        v.object({ onlyLedTeams: v.boolean(), environmentId: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(PortainerTeamSchema))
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Name: v.optional(
          v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['developers'] })),
        ),
      }),
    )
    .output(PortainerTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdMemberships: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PortainerTeamMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
