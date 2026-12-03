import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenreSchema, GenreSingleSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(GenreSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GenreSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
