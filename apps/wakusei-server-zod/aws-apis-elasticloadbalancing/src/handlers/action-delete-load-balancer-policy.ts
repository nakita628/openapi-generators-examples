import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLoadBalancerPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerPolicy',
    description:
      'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      PolicyName: z.string(),
      Action: z.literal('DeleteLoadBalancerPolicy'),
      Version: z.literal('2012-06-01'),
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
    z.object({ Action: z.literal('DeleteLoadBalancerPolicy'), Version: z.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
