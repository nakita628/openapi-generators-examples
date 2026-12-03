import { os } from '@orpc/server'
import * as v from 'valibot'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

export const getInfoApi = os
  .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
  .input(v.object({ api_key: v.optional(v.string()) }))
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
    v.object({
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(v.array(ZoneStatsSchema))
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
    v.object({
      zone: v.string(),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
  .output(v.array(ZoneInfoSchema))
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
    v.object({
      zone: v.string(),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(ZoneInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
