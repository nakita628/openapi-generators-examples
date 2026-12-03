import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLoadBalancer = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancer',
    description:
      '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerName: v.string(),
      Action: v.literal('DeleteLoadBalancer'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLoadBalancer',
    description:
      '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteLoadBalancer'), Version: v.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
