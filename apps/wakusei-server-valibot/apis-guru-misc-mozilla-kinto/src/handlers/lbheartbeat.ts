import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLbheartbeat = os
  .route({
    method: 'GET',
    path: '/__lbheartbeat__',
    tags: ['Utilities'],
    successDescription: 'Returned if server is reachable.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
