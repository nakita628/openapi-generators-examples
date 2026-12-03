import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayerPortal: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(PortalPlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerReturning: t.procedure
    .input(
      z.object({
        year: z.int().min(2014).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReturningProductionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerSearch: t.procedure
    .input(
      z.object({
        searchTerm: z.string(),
        position: z.string().exactOptional(),
        team: z.string().exactOptional(),
        year: z.int().min(2001).exactOptional(),
      }),
    )
    .output(z.array(PlayerSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerUsage: t.procedure
    .input(
      z.object({
        year: z.int().min(2013).default(2022),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z.int().exactOptional(),
        excludeGarbageTime: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PlayerUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
