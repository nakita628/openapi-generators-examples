import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      genre_id: z
        .string()
        .meta({ examples: [93] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2] })
        .exactOptional(),
      region: z
        .string()
        .default('us')
        .meta({ examples: ['us'] })
        .exactOptional(),
      publisher_region: z.string().exactOptional(),
      language: z.string().exactOptional(),
      sort: z
        .enum([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ])
        .default('recent_added_first')
        .exactOptional(),
      safe_mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(BestPodcastsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
