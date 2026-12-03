import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayerPortal: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PortalPlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerReturning: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2014)),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(ReturningProductionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerSearch: t.procedure
    .input(
      v.object({
        searchTerm: v.string(),
        position: v.optional(v.string()),
        team: v.optional(v.string()),
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2001))),
      }),
    )
    .output(v.array(PlayerSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerUsage: t.procedure
    .input(
      v.object({
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2013)), 2022),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(v.pipe(v.number(), v.integer())),
        excludeGarbageTime: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PlayerUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
