import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OpeningExplorerMastersSchema } from '../components'

const t = initTRPC.create()

export const mastersRouter = t.router({
  getMasters: t.procedure
    .input(
      v.object({
        fen: v.optional(v.string()),
        play: v.optional(v.string(), ''),
        since: v.optional(v.string(), '1952-01'),
        until: v.optional(v.string(), '3000-12'),
        moves: v.optional(v.pipe(v.number(), v.integer()), 12),
        topGames: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(15)), 15),
      }),
    )
    .output(OpeningExplorerMastersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMastersPgnGameId: t.procedure.input(v.object({ gameId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
