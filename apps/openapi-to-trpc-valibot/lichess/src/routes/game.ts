import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GameJsonSchema, GamePgnSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameExportGameId: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.codePoints(8)),
        moves: v.optional(v.boolean(), true),
        pgnInJson: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), true),
        clocks: v.optional(v.boolean(), true),
        evals: v.optional(v.boolean(), true),
        accuracy: v.optional(v.boolean(), false),
        opening: v.optional(v.boolean(), true),
        division: v.optional(v.boolean(), true),
        literate: v.optional(v.boolean(), false),
        withBookmarked: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([GamePgnSchema, GameJsonSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
