import { os } from '@orpc/server'
import * as z from 'zod'
import { ListenerArnSchema } from '../components'

export const getActionDescribeListeners = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeListeners',
    description:
      'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string().exactOptional(),
      ListenerArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ListenerArnSchema),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .exactOptional(),
      Action: z.literal('DescribeListeners'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeListeners = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeListeners',
    description:
      'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeListeners'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
