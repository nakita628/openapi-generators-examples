import { os } from '@orpc/server'
import * as z from 'zod'
import { AccessPointPortSchema } from '../components'

export const getActionDeleteLoadBalancerListeners = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerListeners',
    description: 'Deletes the specified listeners from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      LoadBalancerPorts: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccessPointPortSchema),
      ),
      Action: z.literal('DeleteLoadBalancerListeners'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLoadBalancerListeners = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLoadBalancerListeners',
    description: 'Deletes the specified listeners from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteLoadBalancerListeners'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
