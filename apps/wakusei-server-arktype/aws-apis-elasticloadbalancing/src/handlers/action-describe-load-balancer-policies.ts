import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

export const getActionDescribeLoadBalancerPolicies = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancerPolicies',
    description:
      "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      'LoadBalancerName?': type('string'),
      'PolicyNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyNameSchema).array(),
      ),
      Action: type("'DescribeLoadBalancerPolicies'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancerPolicies = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancerPolicies',
    description:
      "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeLoadBalancerPolicies'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
