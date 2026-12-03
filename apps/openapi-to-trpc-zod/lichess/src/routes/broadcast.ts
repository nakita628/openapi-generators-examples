import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastWithRoundsSchema,
  OkSchema,
} from '../components'

const t = initTRPC.create()

export const broadcastRouter = t.router({
  postBroadcastNew: t.procedure.output(BroadcastWithRoundsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBroadcastBroadcastTournamentIdPlayers: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8) }))
    .output(z.array(BroadcastPlayerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdPlayersPlayerId: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8), playerId: z.string() }))
    .output(BroadcastPlayerEntryWithFideAndGamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdTeamsStandings: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8) }))
    .output(z.array(BroadcastTeamLeaderboardEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdEdit: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdNew: t.procedure
    .input(z.object({ broadcastTournamentId: z.string().length(8) }))
    .output(BroadcastRoundNewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastRoundBroadcastRoundIdEdit: t.procedure
    .input(z.object({ broadcastRoundId: z.string().length(8), patch: z.boolean().exactOptional() }))
    .output(BroadcastRoundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
