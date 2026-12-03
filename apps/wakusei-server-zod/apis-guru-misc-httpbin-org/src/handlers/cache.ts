import { os } from '@orpc/server'
import * as z from 'zod'

export const getCache = os
  .route({
    method: 'GET',
    path: '/cache',
    tags: ['Response inspection'],
    summary:
      'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
    successDescription: 'Cached response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCacheValue = os
  .route({
    method: 'GET',
    path: '/cache/{value}',
    tags: ['Response inspection'],
    summary: 'Sets a Cache-Control header for n seconds.',
    successDescription: 'Cache control set',
  })
  .input(
    z.object({
      value: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
