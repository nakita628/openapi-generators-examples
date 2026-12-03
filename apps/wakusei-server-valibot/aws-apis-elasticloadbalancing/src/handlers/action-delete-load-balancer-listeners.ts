import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccessPointPortSchema } from '../components'

export const getActionDeleteLoadBalancerListeners = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerListeners',
    description: 'Deletes the specified listeners from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerName: v.string(),
      LoadBalancerPorts: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccessPointPortSchema),
      ),
      Action: v.literal('DeleteLoadBalancerListeners'),
      Version: v.literal('2012-06-01'),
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
    v.object({
      Action: v.literal('DeleteLoadBalancerListeners'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
