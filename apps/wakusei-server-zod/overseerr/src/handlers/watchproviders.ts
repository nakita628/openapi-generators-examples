import { os } from '@orpc/server'
import * as z from 'zod'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

export const getWatchprovidersRegions = os
  .route({
    method: 'GET',
    path: '/watchproviders/regions',
    tags: ['other'],
    summary: 'Get watch provider regions',
    description: 'Returns a list of all available watch provider regions.\n',
    successDescription: 'Watch provider regions returned',
  })
  .output(z.array(WatchProviderRegionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatchprovidersMovies = os
  .route({
    method: 'GET',
    path: '/watchproviders/movies',
    tags: ['other'],
    summary: 'Get watch provider movies',
    description: 'Returns a list of all available watch providers for movies.\n',
    successDescription: 'Watch providers for movies returned',
  })
  .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
  .output(z.array(WatchProviderDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatchprovidersTv = os
  .route({
    method: 'GET',
    path: '/watchproviders/tv',
    tags: ['other'],
    summary: 'Get watch provider series',
    description: 'Returns a list of all available watch providers for series.\n',
    successDescription: 'Watch providers for series returned',
  })
  .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
  .output(z.array(WatchProviderDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
