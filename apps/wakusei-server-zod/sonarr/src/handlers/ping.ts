import { os } from '@orpc/server'
import { PingResourceSchema } from '../components'

export const getPing = os
  .route({ method: 'GET', path: '/ping', tags: ['Ping'] })
  .output(PingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
