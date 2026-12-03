import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerName: v.optional(v.string()),
      PolicyNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PolicyNameSchema),
        ),
      ),
      Action: v.literal('DescribeLoadBalancerPolicies'),
      Version: v.literal('2012-06-01'),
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
  .input(
    v.object({
      Action: v.literal('DescribeLoadBalancerPolicies'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
