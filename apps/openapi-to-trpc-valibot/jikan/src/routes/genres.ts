import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresAnime: t.procedure
    .input(v.partial(v.object({ filter: GenreQueryFilterSchema })))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresManga: t.procedure
    .input(v.partial(v.object({ filter: GenreQueryFilterSchema })))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
