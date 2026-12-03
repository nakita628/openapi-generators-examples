import { os } from '@orpc/server'
import * as z from 'zod'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

export const getInfoApi = os
  .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
  .input(z.object({ api_key: z.string().exactOptional() }))
  .output(APIKeyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoStat = os
  .route({
    method: 'GET',
    path: '/info/stat/',
    tags: ['info/'],
    summary: 'Returns overall stagtistics',
    successDescription: 'Success',
  })
  .input(
    z.object({
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(z.array(ZoneStatsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoStatZone = os
  .route({
    method: 'GET',
    path: '/info/stat/{zone}',
    tags: ['info/'],
    summary: 'Returns statistics for specific zone',
    successDescription: 'Success',
  })
  .input(
    z.object({
      zone: z.string(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ZoneStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoTld = os
  .route({
    method: 'GET',
    path: '/info/tld/',
    tags: ['info/'],
    summary: 'Returns overall Tld info',
    successDescription: 'Success',
  })
  .output(z.array(ZoneInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoTldZone = os
  .route({
    method: 'GET',
    path: '/info/tld/{zone}',
    tags: ['info/'],
    summary: 'Returns statistics for specific zone',
    successDescription: 'Success',
  })
  .input(
    z.object({
      zone: z.string(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ZoneInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
