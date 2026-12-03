import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      v.object({
        startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        searchTerm: v.string(),
        includeItemTypes: v.optional(v.array(BaseItemKindSchema)),
        excludeItemTypes: v.optional(v.array(BaseItemKindSchema)),
        mediaTypes: v.optional(v.array(MediaTypeSchema)),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        isMovie: v.optional(v.boolean()),
        isSeries: v.optional(v.boolean()),
        isNews: v.optional(v.boolean()),
        isKids: v.optional(v.boolean()),
        isSports: v.optional(v.boolean()),
        includePeople: v.optional(v.boolean(), true),
        includeMedia: v.optional(v.boolean(), true),
        includeGenres: v.optional(v.boolean(), true),
        includeStudios: v.optional(v.boolean(), true),
        includeArtists: v.optional(v.boolean(), true),
      }),
    )
    .output(SearchHintResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
