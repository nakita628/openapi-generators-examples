import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GameMediaSchema,
  GameSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGames: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(1869)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        home: v.optional(v.string()),
        away: v.optional(v.string()),
        conference: v.optional(v.string()),
        division: v.optional(v.string()),
        id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesMedia: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string()),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        mediaType: v.optional(v.string()),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(GameMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesPlayers: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        category: v.optional(v.string()),
        gameId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesTeams: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        gameId: v.optional(v.pipe(v.number(), v.integer())),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesWeather: t.procedure
    .input(
      v.partial(
        v.object({
          gameId: v.pipe(v.number(), v.integer()),
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          week: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          seasonType: v.string(),
          team: v.string(),
          conference: v.string(),
          classification: v.string(),
        }),
      ),
    )
    .output(v.array(GameWeatherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
