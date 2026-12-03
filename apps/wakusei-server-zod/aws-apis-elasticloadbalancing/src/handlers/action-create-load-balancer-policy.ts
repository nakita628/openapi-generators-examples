import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      LoadBalancerName: z.string(),
      PolicyName: z.string(),
      PolicyTypeName: z.string(),
      PolicyAttributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PolicyAttributeSchema),
        )
        .exactOptional(),
      Action: z.literal('CreateLoadBalancerPolicy'),
      Version: z.literal('2012-06-01'),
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
    z.object({ Action: z.literal('CreateLoadBalancerPolicy'), Version: z.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
