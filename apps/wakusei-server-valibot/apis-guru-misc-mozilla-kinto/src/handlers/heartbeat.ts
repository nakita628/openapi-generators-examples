import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHeartbeat = os
  .route({
    method: 'GET',
    path: '/__heartbeat__',
    tags: ['Utilities'],
    successDescription: 'Server is working properly.',
  })
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
