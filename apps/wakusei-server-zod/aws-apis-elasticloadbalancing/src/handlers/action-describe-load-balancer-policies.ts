import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      LoadBalancerName: z.string().exactOptional(),
      PolicyNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PolicyNameSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeLoadBalancerPolicies'),
      Version: z.literal('2012-06-01'),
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
    z.object({
      Action: z.literal('DescribeLoadBalancerPolicies'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
