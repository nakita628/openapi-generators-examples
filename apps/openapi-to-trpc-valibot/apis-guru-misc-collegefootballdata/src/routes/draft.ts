import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

const t = initTRPC.create()

export const draftRouter = t.router({
  getDraftPicks: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer()),
          nflTeam: v.string(),
          college: v.string(),
          conference: v.string(),
          position: v.string(),
        }),
      ),
    )
    .output(v.array(DraftPickSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftPositions: t.procedure.output(v.array(DraftPositionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDraftTeams: t.procedure.output(v.array(DraftTeamSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
