import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchIdTypeId: t.procedure
    .input(
      v.object({
        id_type: v.picklist(['trakt', 'imdb', 'tmdb', 'tvdb']),
        id: v.string(),
        type: v.optional(v.picklist(['movie', 'show', 'episode', 'person', 'list'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchType: t.procedure
    .input(
      v.object({
        type: v.picklist(['movie', 'show', 'episode', 'person', 'list']),
        query: v.string(),
        body: v.picklist([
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
