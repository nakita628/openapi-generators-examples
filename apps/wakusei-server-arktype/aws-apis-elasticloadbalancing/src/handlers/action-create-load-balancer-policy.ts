import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicyAttributeSchema } from '../components'

export const getActionCreateLoadBalancerPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLoadBalancerPolicy',
    description:
      '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      PolicyName: type('string'),
      PolicyTypeName: type('string'),
      'PolicyAttributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyAttributeSchema).array(),
      ),
      Action: type("'CreateLoadBalancerPolicy'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLoadBalancerPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLoadBalancerPolicy',
    description:
      '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateLoadBalancerPolicy'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
