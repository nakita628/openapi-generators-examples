import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      v.object({
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "Optional. Supply a user id to search within a user's library or omit to search all.",
            ),
          ),
        ),
        searchTerm: v.pipe(v.string(), v.description('The search term to filter on.')),
        includeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        excludeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        mediaTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('If specified, only children of the parent are returned.'),
          ),
        ),
        isMovie: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter for movies.')),
        ),
        isSeries: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter for series.')),
        ),
        isNews: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter for news.')),
        ),
        isKids: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter for kids.')),
        ),
        isSports: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter for sports.')),
        ),
        includePeople: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional filter whether to include people.'),
        ),
        includeMedia: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional filter whether to include media.'),
        ),
        includeGenres: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional filter whether to include genres.'),
        ),
        includeStudios: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional filter whether to include studios.'),
        ),
        includeArtists: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional filter whether to include artists.'),
        ),
      }),
    )
    .output(SearchHintResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
