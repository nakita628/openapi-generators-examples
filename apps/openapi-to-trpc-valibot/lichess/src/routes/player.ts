import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayer: t.procedure
    .input(
      v.object({
        player: v.string(),
        color: v.picklist(['white', 'black']),
        variant: v.optional(VariantKeySchema, 'standard'),
        fen: v.optional(v.string()),
        play: v.optional(v.string(), ''),
        speeds: v.optional(v.array(SpeedSchema)),
        modes: v.optional(v.array(v.picklist(['casual', 'rated']))),
        since: v.optional(v.string(), '1952-01'),
        until: v.optional(v.string(), '3000-12'),
        moves: v.optional(v.pipe(v.number(), v.integer())),
        recentGames: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(8)), 8),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
