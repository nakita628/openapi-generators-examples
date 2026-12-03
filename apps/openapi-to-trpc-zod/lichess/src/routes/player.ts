import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayer: t.procedure
    .input(
      z.object({
        player: z.string(),
        color: z.enum(['white', 'black']),
        variant: VariantKeySchema.default('standard').exactOptional(),
        fen: z.string().exactOptional(),
        play: z.string().default('').exactOptional(),
        speeds: z.array(SpeedSchema).exactOptional(),
        modes: z.array(z.enum(['casual', 'rated'])).exactOptional(),
        since: z.string().default('1952-01').exactOptional(),
        until: z.string().default('3000-12').exactOptional(),
        moves: z.int().exactOptional(),
        recentGames: z.int().max(8).default(8).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
