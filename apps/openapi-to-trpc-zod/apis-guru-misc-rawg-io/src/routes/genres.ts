import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenreSchema, GenreSingleSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GenreSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GenreSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
