import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OpeningExplorerMastersSchema } from '../components'

const t = initTRPC.create()

export const mastersRouter = t.router({
  getMasters: t.procedure
    .input(
      z.object({
        fen: z.string().exactOptional(),
        play: z.string().default('').exactOptional(),
        since: z.string().default('1952-01').exactOptional(),
        until: z.string().default('3000-12').exactOptional(),
        moves: z.int().default(12).exactOptional(),
        topGames: z.int().max(15).default(15).exactOptional(),
      }),
    )
    .output(OpeningExplorerMastersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMastersPgnGameId: t.procedure.input(z.object({ gameId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
