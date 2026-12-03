import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicyTypeNameSchema } from '../components'

export const getActionDescribeLoadBalancerPolicyTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancerPolicyTypes',
    description:
      '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'PolicyTypeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyTypeNameSchema).array(),
      ),
      Action: type("'DescribeLoadBalancerPolicyTypes'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancerPolicyTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancerPolicyTypes',
    description:
      '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeLoadBalancerPolicyTypes'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
