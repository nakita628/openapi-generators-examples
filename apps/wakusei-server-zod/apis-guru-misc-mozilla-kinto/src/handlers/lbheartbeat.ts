import { os } from '@orpc/server'
import * as z from 'zod'

export const getLbheartbeat = os
  .route({
    method: 'GET',
    path: '/__lbheartbeat__',
    tags: ['Utilities'],
    successDescription: 'Returned if server is reachable.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
