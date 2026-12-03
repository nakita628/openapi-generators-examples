import { os } from '@orpc/server'
import { GetLoadBalancersRequestSchema, GetLoadBalancersResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetLoadBalancers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancers',
    description: 'Returns information about all load balancers in an account.',
    successDescription: 'Success',
  })
  .input(GetLoadBalancersRequestSchema)
  .output(GetLoadBalancersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
