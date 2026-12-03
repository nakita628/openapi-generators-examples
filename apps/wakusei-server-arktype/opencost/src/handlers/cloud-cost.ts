import { os } from '@orpc/server'
import { type } from 'arktype'
import { CloudCostResponseSchema } from '../components'

export const getCloudCost = os
  .route({
    method: 'GET',
    path: '/cloudCost',
    summary: 'query for cloud provider billing data',
    description:
      'Retrieves non-K8s cloud provider costs via cloud integration. Requires `CLOUD_COST_ENABLED=true`; when disabled this route is not registered and requests return 404.',
    successDescription: 'Success',
  })
  .input(type({ window: type('string') }))
  .output(CloudCostResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
