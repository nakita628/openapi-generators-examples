import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

const t = initTRPC.create()

export const ppaRouter = t.router({
  getPpaGames: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        excludeGarbageTime: v.optional(v.boolean()),
        seasonType: v.optional(v.string(), 'regular'),
      }),
    )
    .output(v.array(GamePPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersGames: t.procedure
    .input(
      v.object({
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2013))),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        team: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(v.pipe(v.number(), v.integer())),
        threshold: v.optional(v.string()),
        excludeGarbageTime: v.optional(v.boolean()),
        seasonType: v.optional(v.string(), 'regular'),
      }),
    )
    .output(v.array(PlayerGamePPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersSeason: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2013)),
          team: v.string(),
          conference: v.string(),
          position: v.string(),
          playerId: v.pipe(v.number(), v.integer()),
          threshold: v.string(),
          excludeGarbageTime: v.boolean(),
        }),
      ),
    )
    .output(v.array(PlayerSeasonPPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPredicted: t.procedure
    .input(
      v.object({
        down: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)),
        distance: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
      }),
    )
    .output(v.array(PredictedPointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaTeams: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          team: v.string(),
          conference: v.string(),
          excludeGarbageTime: v.boolean(),
        }),
      ),
    )
    .output(v.array(TeamPPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
