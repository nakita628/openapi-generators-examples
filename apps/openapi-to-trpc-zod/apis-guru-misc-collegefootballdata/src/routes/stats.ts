import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsGameAdvanced: t.procedure
    .input(
      z.object({
        year: z.int().min(2001).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        opponent: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
        seasonType: z.string().exactOptional(),
      }),
    )
    .output(z.array(AdvancedGameStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPlayerSeason: t.procedure
    .input(
      z.object({
        year: z.int(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z.int().exactOptional(),
        endWeek: z.int().exactOptional(),
        seasonType: z.string().exactOptional(),
        category: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeason: t.procedure
    .input(
      z.object({
        year: z.int().min(2001).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z.int().min(1).max(16).exactOptional(),
        endWeek: z.int().min(1).max(16).exactOptional(),
      }),
    )
    .output(z.array(TeamSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeasonAdvanced: t.procedure
    .input(
      z.object({
        year: z.int().min(2001).exactOptional(),
        team: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
        startWeek: z.int().min(1).max(16).exactOptional(),
        endWeek: z.int().min(1).max(16).exactOptional(),
      }),
    )
    .output(z.array(AdvancedSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
