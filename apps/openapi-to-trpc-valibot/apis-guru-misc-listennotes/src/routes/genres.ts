import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetGenresResponseSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(
      v.object({
        top_level_only: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(GetGenresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
