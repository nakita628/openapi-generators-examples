import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LoadBalancerName: type('string'),
      Subnets: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      Action: type("'DetachLoadBalancerFromSubnets'"),
      Version: type("'2012-06-01'"),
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
  .input(type({ Action: type("'DetachLoadBalancerFromSubnets'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
