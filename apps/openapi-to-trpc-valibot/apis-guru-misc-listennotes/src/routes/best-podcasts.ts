import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BestPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const bestPodcastsRouter = t.router({
  getBestPodcasts: t.procedure
    .input(
      v.object({
        genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] }))),
        region: v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] })),
        publisher_region: v.optional(v.string()),
        language: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
            'listen_score',
          ]),
          'recent_added_first',
        ),
        safe_mode: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(BestPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
