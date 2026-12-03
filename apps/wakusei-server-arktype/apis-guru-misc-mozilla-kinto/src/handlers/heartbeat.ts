import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHeartbeat = os
  .route({
    method: 'GET',
    path: '/__heartbeat__',
    tags: ['Utilities'],
    successDescription: 'Server is working properly.',
  })
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
