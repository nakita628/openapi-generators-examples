import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OpeningExplorerLichessSchema, SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const lichessRouter = t.router({
  getLichess: t.procedure
    .input(
      z.object({
        variant: VariantKeySchema.default('standard').exactOptional(),
        fen: z.string().exactOptional(),
        play: z.string().default('').exactOptional(),
        speeds: z.array(SpeedSchema).exactOptional(),
        ratings: z
          .array(
            z.union([
              z.literal(0),
              z.literal(1000),
              z.literal(1200),
              z.literal(1400),
              z.literal(1600),
              z.literal(1800),
              z.literal(2000),
              z.literal(2200),
              z.literal(2500),
            ]),
          )
          .exactOptional(),
        since: z.string().default('1952-01').exactOptional(),
        until: z.string().default('3000-12').exactOptional(),
        moves: z.int().default(12).exactOptional(),
        topGames: z.int().max(4).default(4).exactOptional(),
        recentGames: z.int().max(4).default(4).exactOptional(),
        history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(OpeningExplorerLichessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
