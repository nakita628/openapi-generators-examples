import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeLoadBalancerAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancerAttributes',
    description: 'Describes the attributes for the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      Action: z.literal('DescribeLoadBalancerAttributes'),
      Version: z.literal('2012-06-01'),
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
    z.object({
      Action: z.literal('DescribeLoadBalancerAttributes'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
