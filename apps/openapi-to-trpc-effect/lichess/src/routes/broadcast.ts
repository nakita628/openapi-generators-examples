import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  postBroadcastNew: t.procedure
    .output(Schema.toStandardSchemaV1(BroadcastWithRoundsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BroadcastPlayerEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdPlayersPlayerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          playerId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastPlayerEntryWithFideAndGamesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdTeamsStandings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BroadcastTeamLeaderboardEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastRoundNewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastRoundBroadcastRoundIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          patch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastRoundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
