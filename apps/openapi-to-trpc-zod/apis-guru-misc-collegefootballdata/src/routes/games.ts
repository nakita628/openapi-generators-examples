import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        year: z.int().min(1869),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        division: z.string().exactOptional(),
        id: z.int().exactOptional(),
      }),
    )
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesMedia: t.procedure
    .input(
      z.object({
        year: z.int().min(2001),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        mediaType: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesPlayers: t.procedure
    .input(
      z.object({
        year: z.int().min(2001),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        category: z.string().exactOptional(),
        gameId: z.int().exactOptional(),
      }),
    )
    .output(z.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesTeams: t.procedure
    .input(
      z.object({
        year: z.int().min(2001),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        gameId: z.int().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesWeather: t.procedure
    .input(
      z.object({
        gameId: z.int().exactOptional(),
        year: z.int().min(2001).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameWeatherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
