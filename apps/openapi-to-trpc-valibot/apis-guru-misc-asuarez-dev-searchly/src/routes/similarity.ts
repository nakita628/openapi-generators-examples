import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIResponseSimilaritySchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarityByContent: t.procedure
    .input(
      v.partial(
        v.object({
          content: v.pipe(v.string(), v.description('Content for searching similarity.')),
        }),
      ),
    )
    .output(APIResponseSimilaritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimilarityBySong: t.procedure
    .input(v.object({ song_id: v.pipe(v.number(), v.integer()) }))
    .output(APIResponseSimilaritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
