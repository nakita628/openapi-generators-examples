import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApi = os
  .route({
    method: 'GET',
    path: '/__api__',
    tags: ['Utilities'],
    successDescription: 'Return an OpenAPI description of the running instance.',
  })
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
