import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIResponseSimilaritySchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarityByContent: t.procedure
    .input(
      z.object({
        content: z
          .string()
          .meta({ description: 'Content for searching similarity.' })
          .exactOptional(),
      }),
    )
    .output(APIResponseSimilaritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimilarityBySong: t.procedure
    .input(z.object({ song_id: z.int() }))
    .output(APIResponseSimilaritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
