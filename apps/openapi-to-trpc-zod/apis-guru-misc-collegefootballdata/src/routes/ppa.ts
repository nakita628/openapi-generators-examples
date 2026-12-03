import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        year: z.int().min(2001),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(GamePPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersGames: t.procedure
    .input(
      z.object({
        year: z.int().min(2013).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z.int().exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(PlayerGamePPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersSeason: t.procedure
    .input(
      z.object({
        year: z.int().min(2013).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z.int().exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PlayerSeasonPPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPredicted: t.procedure
    .input(z.object({ down: z.int().min(1).max(4), distance: z.int().min(1).max(99) }))
    .output(z.array(PredictedPointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaTeams: t.procedure
    .input(
      z.object({
        year: z.int().min(2001).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TeamPPASchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
