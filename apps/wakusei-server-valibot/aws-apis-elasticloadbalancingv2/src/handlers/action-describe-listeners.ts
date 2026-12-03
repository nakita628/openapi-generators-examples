import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerArn: v.optional(v.string()),
      ListenerArns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ListenerArnSchema),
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
      Action: v.literal('DescribeListeners'),
      Version: v.literal('2015-12-01'),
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
    v.object({
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeListeners'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
