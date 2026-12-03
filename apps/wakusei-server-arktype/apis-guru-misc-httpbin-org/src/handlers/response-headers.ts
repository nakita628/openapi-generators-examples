import { os } from '@orpc/server'
import { type } from 'arktype'

export const getResponseHeaders = os
  .route({
    method: 'GET',
    path: '/response-headers',
    tags: ['Response inspection'],
    summary: 'Returns a set of response headers from the query string.',
    successDescription: 'Response headers',
  })
  .input(
    type({
      'freeform?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResponseHeaders = os
  .route({
    method: 'POST',
    path: '/response-headers',
    tags: ['Response inspection'],
    summary: 'Returns a set of response headers from the query string.',
    successDescription: 'Response headers',
  })
  .input(
    type({
      'freeform?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
