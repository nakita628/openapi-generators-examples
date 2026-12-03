import { os } from '@orpc/server'
import * as z from 'zod'

export const getTime = os
  .route({
    method: 'GET',
    path: '/time',
    tags: ['Stats'],
    summary: 'Get the service time',
    description: 'This returns the service time in milliseconds since the epoch.',
  })
  .input(z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
