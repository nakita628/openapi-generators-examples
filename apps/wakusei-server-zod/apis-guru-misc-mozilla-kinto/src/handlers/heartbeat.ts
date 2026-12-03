import { os } from '@orpc/server'
import * as z from 'zod'

export const getHeartbeat = os
  .route({
    method: 'GET',
    path: '/__heartbeat__',
    tags: ['Utilities'],
    successDescription: 'Server is working properly.',
  })
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
