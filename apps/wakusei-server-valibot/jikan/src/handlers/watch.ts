import { os } from '@orpc/server'
import * as v from 'valibot'
import { WatchEpisodesSchema, WatchPromosSchema } from '../components'

export const getWatchEpisodes = os
  .route({
    method: 'GET',
    path: '/watch/episodes',
    tags: ['watch'],
    successDescription: 'Returns Recently Added Episodes',
  })
  .output(WatchEpisodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatchEpisodesPopular = os
  .route({
    method: 'GET',
    path: '/watch/episodes/popular',
    tags: ['watch'],
    successDescription: 'Returns Popular Episodes',
  })
  .output(WatchEpisodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatchPromos = os
  .route({
    method: 'GET',
    path: '/watch/promos',
    tags: ['watch'],
    successDescription: 'Returns Recently Added Promotional Videos',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(WatchPromosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatchPromosPopular = os
  .route({
    method: 'GET',
    path: '/watch/promos/popular',
    tags: ['watch'],
    successDescription: 'Returns Popular Promotional Videos',
  })
  .output(WatchPromosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
