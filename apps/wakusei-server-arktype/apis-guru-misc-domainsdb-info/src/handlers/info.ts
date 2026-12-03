import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

export const getInfoApi = os
  .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
  .input(type({ 'api_key?': type('string') }))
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
    type({
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ZoneStatsSchema).array())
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
    type({
      zone: type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(type(ZoneInfoSchema).array())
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
    type({
      zone: type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ZoneInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
