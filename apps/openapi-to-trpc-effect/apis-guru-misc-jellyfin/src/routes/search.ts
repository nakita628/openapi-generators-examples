import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Optional. Supply a user id to search within a user's library or omit to search all.",
            }),
          ),
          searchTerm: Schema.String.annotate({ description: 'The search term to filter on.' }),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
            }),
          ),
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'If specified, only children of the parent are returned.',
            }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional filter for movies.' }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional filter for series.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional filter for news.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional filter for kids.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional filter for sports.' }),
          ),
          includePeople: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional filter whether to include people.' }),
          includeMedia: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional filter whether to include media.' }),
          includeGenres: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional filter whether to include genres.' }),
          includeStudios: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional filter whether to include studios.' }),
          includeArtists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional filter whether to include artists.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchHintResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
