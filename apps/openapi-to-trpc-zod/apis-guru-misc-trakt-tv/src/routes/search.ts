import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchIdTypeId: t.procedure
    .input(
      z.object({
        id_type: z.enum(['trakt', 'imdb', 'tmdb', 'tvdb']),
        id: z.string(),
        type: z.enum(['movie', 'show', 'episode', 'person', 'list']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchType: t.procedure
    .input(
      z.object({
        type: z.enum(['movie', 'show', 'episode', 'person', 'list']),
        query: z.string(),
        body: z.enum([
          'title',
          'tagline',
          'overview',
          'people',
          'translations',
          'aliases',
          'name',
          'biography',
          'description',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
