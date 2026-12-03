import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
