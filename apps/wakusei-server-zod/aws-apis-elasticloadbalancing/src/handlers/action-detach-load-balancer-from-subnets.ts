import { os } from '@orpc/server'
import * as z from 'zod'
import { SubnetIdSchema } from '../components'

export const getActionDetachLoadBalancerFromSubnets = os
  .route({
    method: 'GET',
    path: '/#Action=DetachLoadBalancerFromSubnets',
    description:
      '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      Subnets: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubnetIdSchema),
      ),
      Action: z.literal('DetachLoadBalancerFromSubnets'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachLoadBalancerFromSubnets = os
  .route({
    method: 'POST',
    path: '/#Action=DetachLoadBalancerFromSubnets',
    description:
      '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DetachLoadBalancerFromSubnets'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
