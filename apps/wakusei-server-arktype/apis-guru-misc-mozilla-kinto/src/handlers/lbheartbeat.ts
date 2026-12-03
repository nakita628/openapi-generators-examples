import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLbheartbeat = os
  .route({
    method: 'GET',
    path: '/__lbheartbeat__',
    tags: ['Utilities'],
    successDescription: 'Returned if server is reachable.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
