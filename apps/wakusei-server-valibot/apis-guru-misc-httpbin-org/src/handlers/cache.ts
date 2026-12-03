import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      value: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
