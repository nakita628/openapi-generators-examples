import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLoadBalancerPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerPolicy',
    description:
      'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerName: v.string(),
      PolicyName: v.string(),
      Action: v.literal('DeleteLoadBalancerPolicy'),
      Version: v.literal('2012-06-01'),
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
  .input(
    v.object({ Action: v.literal('DeleteLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
