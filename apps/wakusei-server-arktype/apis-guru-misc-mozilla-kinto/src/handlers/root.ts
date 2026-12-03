import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Utilities'],
    successDescription: 'Return information about the running Instance.',
  })
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
