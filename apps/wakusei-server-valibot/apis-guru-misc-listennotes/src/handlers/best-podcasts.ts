import { os } from '@orpc/server'
import * as v from 'valibot'
import { BestPodcastsResponseSchema } from '../components'

export const getBestPodcasts = os
  .route({
    method: 'GET',
    path: '/best_podcasts',
    tags: ['Directory API'],
    summary: 'Fetch a list of best podcasts by genre',
    description:
      'Get a list of curated best podcasts by genre,\nwhich are curated by Listen Notes staffs based on various signals from the Internet, e.g.,\ntop charts on other podcast platforms, recommendations from mainstream media,\nuser activities on listennotes.com...\nYou can get the genre ids from `GET /genres` endpoint.\nThis endpoint returns same data as https://www.listennotes.com/best-podcasts/\n',
  })
  .input(
    v.object({
      genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      region: v.optional(v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] }))),
      publisher_region: v.optional(v.string()),
      language: v.optional(v.string()),
      sort: v.optional(
        v.optional(
          v.picklist([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
            'listen_score',
          ]),
          'recent_added_first',
        ),
      ),
      safe_mode: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
    }),
  )
  .output(BestPodcastsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
