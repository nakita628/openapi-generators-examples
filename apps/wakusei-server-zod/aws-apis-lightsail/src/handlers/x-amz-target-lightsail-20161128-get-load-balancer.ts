import { os } from '@orpc/server'
import { GetLoadBalancerRequestSchema, GetLoadBalancerResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancer',
    description: 'Returns information about the specified Lightsail load balancer.',
    successDescription: 'Success',
  })
  .input(GetLoadBalancerRequestSchema)
  .output(GetLoadBalancerResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
