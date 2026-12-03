import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'genre_id?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string'),
      'publisher_region?': type('string'),
      'language?': type('string'),
      'sort?': type(
        "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first' | 'listen_score'",
      ),
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(BestPodcastsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
