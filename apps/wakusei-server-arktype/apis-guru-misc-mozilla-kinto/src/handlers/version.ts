import { os } from '@orpc/server'
import { type } from 'arktype'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/__version__',
    tags: ['Utilities'],
    successDescription: 'Return the running Instance version information.',
  })
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
