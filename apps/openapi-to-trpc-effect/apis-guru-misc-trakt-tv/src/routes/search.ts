import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_type: Schema.Literals(['trakt', 'imdb', 'tmdb', 'tvdb']),
          id: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['movie', 'show', 'episode', 'person', 'list'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movie', 'show', 'episode', 'person', 'list']),
          query: Schema.String,
          body: Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
