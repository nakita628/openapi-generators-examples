import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetGamesResponseSchema, GetTopGamesResponseSchema } from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesTop: t.procedure
    .input(
      v.partial(
        v.object({
          first: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(GetTopGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGames: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.array(v.string()),
          name: v.array(v.string()),
          igdb_id: v.array(v.string()),
        }),
      ),
    )
    .output(GetGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
