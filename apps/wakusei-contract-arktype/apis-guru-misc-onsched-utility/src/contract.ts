import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ThreadPoolInfoSchema } from './components'

export const contract = {
  getUtilityV1HealthHeartbeat: oc
    .route({
      method: 'GET',
      path: '/utility/v1/health/heartbeat',
      tags: ['Health'],
      successDescription: 'Success',
    })
    .output(type('string')),
  getUtilityV1HealthThreadinfo: oc
    .route({
      method: 'GET',
      path: '/utility/v1/health/threadinfo',
      tags: ['Health'],
      successDescription: 'Success',
    })
    .output(ThreadPoolInfoSchema),
}
