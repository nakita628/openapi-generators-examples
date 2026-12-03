import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeLoadBalancerAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancerAttributes',
    description: 'Describes the attributes for the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerName: v.string(),
      Action: v.literal('DescribeLoadBalancerAttributes'),
      Version: v.literal('2012-06-01'),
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
  .input(
    v.object({
      Action: v.literal('DescribeLoadBalancerAttributes'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
