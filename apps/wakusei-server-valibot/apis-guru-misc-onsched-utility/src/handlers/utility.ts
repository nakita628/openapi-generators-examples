import { os } from '@orpc/server'
import * as v from 'valibot'
import { ThreadPoolInfoSchema } from '../components'

export const getUtilityV1HealthHeartbeat = os
  .route({
    method: 'GET',
    path: '/utility/v1/health/heartbeat',
    tags: ['Health'],
    successDescription: 'Success',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUtilityV1HealthThreadinfo = os
  .route({
    method: 'GET',
    path: '/utility/v1/health/threadinfo',
    tags: ['Health'],
    successDescription: 'Success',
  })
  .output(ThreadPoolInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
