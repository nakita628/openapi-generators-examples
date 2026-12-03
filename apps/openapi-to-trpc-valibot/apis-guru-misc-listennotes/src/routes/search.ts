import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
        sort_by_date: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
        type: v.pipe(
          v.optional(v.picklist(['episode', 'podcast', 'curated']), 'episode'),
          v.metadata({ examples: ['episode'] }),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        len_min: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [10] }),
        ),
        len_max: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
        ),
        episode_count_min: v.optional(v.pipe(v.number(), v.integer())),
        episode_count_max: v.optional(v.pipe(v.number(), v.integer())),
        update_freq_min: v.optional(v.pipe(v.number(), v.integer())),
        update_freq_max: v.optional(v.pipe(v.number(), v.integer())),
        genre_ids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['68,82'] }))),
        published_before: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1580172454000] })),
        ),
        published_after: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        only_in: v.pipe(
          v.optional(v.string(), 'title,description,author,audio'),
          v.metadata({ examples: ['title,description'] }),
        ),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['English'] }))),
        region: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        ocid: v.optional(v.string()),
        ncid: v.optional(v.string()),
        safe_mode: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
        unique_podcasts: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
