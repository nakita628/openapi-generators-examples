import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OpeningExplorerLichessSchema, SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const lichessRouter = t.router({
  getLichess: t.procedure
    .input(
      v.object({
        variant: v.optional(VariantKeySchema, 'standard'),
        fen: v.optional(v.string()),
        play: v.optional(v.string(), ''),
        speeds: v.optional(v.array(SpeedSchema)),
        ratings: v.optional(
          v.array(
            v.union([
              v.literal(0),
              v.literal(1000),
              v.literal(1200),
              v.literal(1400),
              v.literal(1600),
              v.literal(1800),
              v.literal(2000),
              v.literal(2200),
              v.literal(2500),
            ]),
          ),
        ),
        since: v.optional(v.string(), '1952-01'),
        until: v.optional(v.string(), '3000-12'),
        moves: v.optional(v.pipe(v.number(), v.integer()), 12),
        topGames: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(4)), 4),
        recentGames: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(4)), 4),
        history: v.optional(v.boolean(), false),
      }),
    )
    .output(OpeningExplorerLichessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
