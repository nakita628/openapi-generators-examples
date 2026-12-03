import { os } from '@orpc/server'
import * as z from 'zod'
import { AccessPointNameSchema } from '../components'

export const getActionDescribeLoadBalancers = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancers',
    description:
      'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AccessPointNameSchema),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .exactOptional(),
      Action: z.literal('DescribeLoadBalancers'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancers = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancers',
    description:
      'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeLoadBalancers'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
