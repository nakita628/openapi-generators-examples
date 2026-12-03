import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          searchTerm: Schema.String,
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          excludeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          isMovie: Schema.optionalKey(Schema.Boolean),
          isSeries: Schema.optionalKey(Schema.Boolean),
          isNews: Schema.optionalKey(Schema.Boolean),
          isKids: Schema.optionalKey(Schema.Boolean),
          isSports: Schema.optionalKey(Schema.Boolean),
          includePeople: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          includeMedia: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          includeGenres: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          includeStudios: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          includeArtists: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchHintResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
