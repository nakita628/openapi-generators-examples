import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLoadBalancerPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerPolicy',
    description:
      'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      PolicyName: type('string'),
      Action: type("'DeleteLoadBalancerPolicy'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLoadBalancerPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLoadBalancerPolicy',
    description:
      'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteLoadBalancerPolicy'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
