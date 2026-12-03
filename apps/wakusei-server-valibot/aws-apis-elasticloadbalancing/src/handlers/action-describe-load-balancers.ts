import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccessPointNameSchema),
        ),
      ),
      Marker: v.optional(v.string()),
      PageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(400),
        ),
      ),
      Action: v.literal('DescribeLoadBalancers'),
      Version: v.literal('2012-06-01'),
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
    v.object({
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeLoadBalancers'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
