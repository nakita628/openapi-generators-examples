import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeLoadBalancerAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancerAttributes',
    description: 'Describes the attributes for the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      Action: type("'DescribeLoadBalancerAttributes'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancerAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancerAttributes',
    description: 'Describes the attributes for the specified load balancer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeLoadBalancerAttributes'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
