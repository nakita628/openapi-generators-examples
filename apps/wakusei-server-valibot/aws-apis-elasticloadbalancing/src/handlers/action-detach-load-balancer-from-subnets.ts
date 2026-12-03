import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerName: v.string(),
      Subnets: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubnetIdSchema),
      ),
      Action: v.literal('DetachLoadBalancerFromSubnets'),
      Version: v.literal('2012-06-01'),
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
    v.object({
      Action: v.literal('DetachLoadBalancerFromSubnets'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
