import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GameJsonSchema, GamePgnSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameExportGameId: t.procedure
    .input(
      z.object({
        gameId: z.string().length(8),
        moves: z.boolean().default(true).exactOptional(),
        pgnInJson: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(true).exactOptional(),
        clocks: z.boolean().default(true).exactOptional(),
        evals: z.boolean().default(true).exactOptional(),
        accuracy: z.boolean().default(false).exactOptional(),
        opening: z.boolean().default(true).exactOptional(),
        division: z.boolean().default(true).exactOptional(),
        literate: z.boolean().default(false).exactOptional(),
        withBookmarked: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
