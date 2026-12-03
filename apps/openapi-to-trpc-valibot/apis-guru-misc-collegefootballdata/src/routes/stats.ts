import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsGameAdvanced: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          week: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          team: v.string(),
          opponent: v.string(),
          excludeGarbageTime: v.boolean(),
          seasonType: v.string(),
        }),
      ),
    )
    .output(v.array(AdvancedGameStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPlayerSeason: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        startWeek: v.optional(v.pipe(v.number(), v.integer())),
        endWeek: v.optional(v.pipe(v.number(), v.integer())),
        seasonType: v.optional(v.string()),
        category: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeason: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          team: v.string(),
          conference: v.string(),
          startWeek: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          endWeek: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
        }),
      ),
    )
    .output(v.array(TeamSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeasonAdvanced: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          team: v.string(),
          excludeGarbageTime: v.boolean(),
          startWeek: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          endWeek: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
        }),
      ),
    )
    .output(v.array(AdvancedSeasonStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
