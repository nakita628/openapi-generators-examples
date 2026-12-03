import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerName: v.string(),
      PolicyName: v.string(),
      PolicyTypeName: v.string(),
      PolicyAttributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PolicyAttributeSchema),
        ),
      ),
      Action: v.literal('CreateLoadBalancerPolicy'),
      Version: v.literal('2012-06-01'),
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
  .input(
    v.object({ Action: v.literal('CreateLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
