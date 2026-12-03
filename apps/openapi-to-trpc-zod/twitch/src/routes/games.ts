import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetGamesResponseSchema, GetTopGamesResponseSchema } from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesTop: t.procedure
    .input(
      z.object({
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(GetTopGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGames: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        igdb_id: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GetGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
