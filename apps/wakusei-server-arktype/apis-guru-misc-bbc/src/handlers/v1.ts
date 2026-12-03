import { os } from '@orpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

export const getV1BrandsPid = os
  .route({
    method: 'GET',
    path: '/v1/brands/{pid}',
    tags: ['Raw'],
    summary: 'Get raw brand',
    description: 'Get raw brand',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BrandsPidFranchises = os
  .route({
    method: 'GET',
    path: '/v1/brands/{pid}/franchises/',
    tags: ['Raw'],
    summary: 'Get raw brand franchise',
    description: 'Get raw brand franchises',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EpisodesPid = os
  .route({
    method: 'GET',
    path: '/v1/episodes/{pid}',
    tags: ['Raw'],
    summary: 'Get raw episode',
    description: 'Get raw episode',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EpisodesPidAncestors = os
  .route({
    method: 'GET',
    path: '/v1/episodes/{pid}/ancestors/',
    tags: ['Raw'],
    summary: 'Get raw ancestors',
    description: 'Get raw ancestors',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EpisodesPidFormats = os
  .route({
    method: 'GET',
    path: '/v1/episodes/{pid}/formats/',
    tags: ['Raw'],
    summary: 'Get raw formats',
    description: 'Get raw formats',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EpisodesPidGenreGroups = os
  .route({
    method: 'GET',
    path: '/v1/episodes/{pid}/genre_groups/',
    tags: ['Raw'],
    summary: 'Get raw genre groups',
    description: 'Get raw genre groups',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesPid = os
  .route({
    method: 'GET',
    path: '/v1/images/{pid}',
    tags: ['Raw'],
    summary: 'Get raw image',
    description: 'Get raw image',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MasterBrandsMbid = os
  .route({
    method: 'GET',
    path: '/v1/master_brands/{mbid}',
    tags: ['Raw'],
    summary: 'Get raw masterbrand',
    description: 'Get raw masterbrand',
    successDescription: 'Nitro response',
  })
  .input(type({ mbid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PromotionsPid = os
  .route({
    method: 'GET',
    path: '/v1/promotions/{pid}',
    tags: ['Raw'],
    summary: 'Get raw promotion',
    description: 'Get raw promotion',
    successDescription: 'Nitro response',
  })
  .input(type({ pid: type('string') }))
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
