import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(v.array(BroadcastPlayerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdPlayersPlayerId: t.procedure
    .input(
      v.object({
        broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)),
        playerId: v.string(),
      }),
    )
    .output(BroadcastPlayerEntryWithFideAndGamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdTeamsStandings: t.procedure
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(v.array(BroadcastTeamLeaderboardEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdEdit: t.procedure
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdNew: t.procedure
    .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
    .output(BroadcastRoundNewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastRoundBroadcastRoundIdEdit: t.procedure
    .input(
      v.object({
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
        patch: v.optional(v.boolean()),
      }),
    )
    .output(BroadcastRoundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
