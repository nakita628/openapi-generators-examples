import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GameSchema,
  NewsSchema,
  PlayerSchema,
  RefereeSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatAllTeams: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreAnyGamesInProgress: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentSeason: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDepthCharts: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TeamDepthChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFreeAgents: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesSeason: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNews: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByPlayerIDPlayerid: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(z.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersTeam: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatReferees: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(RefereeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStadiums: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(StadiumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsSeason: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(StandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: t.procedure
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsSeason: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(TeamSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
