import { os } from '@orpc/server'
import * as v from 'valibot'
import { LoadBalancerArnSchema, LoadBalancerNameSchema } from '../components'

export const getActionDescribeLoadBalancers = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancers',
    description: 'Describes the specified load balancers or all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerArns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LoadBalancerArnSchema),
        ),
      ),
      Names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LoadBalancerNameSchema),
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
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancers = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancers',
    description: 'Describes the specified load balancers or all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeLoadBalancers'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
