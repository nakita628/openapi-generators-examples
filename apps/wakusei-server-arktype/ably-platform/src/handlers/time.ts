import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTime = os
  .route({
    method: 'GET',
    path: '/time',
    tags: ['Stats'],
    summary: 'Get the service time',
    description: 'This returns the service time in milliseconds since the epoch.',
  })
  .input(type({ 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
