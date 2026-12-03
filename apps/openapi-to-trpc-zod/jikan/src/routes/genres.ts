import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresAnime: t.procedure
    .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresManga: t.procedure
    .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
