import { os } from '@orpc/server'
import * as z from 'zod'
import { LoadBalancerAttributeSchema } from '../components'

export const getActionModifyLoadBalancerAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLoadBalancerAttributes',
    description:
      "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string(),
      Attributes: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LoadBalancerAttributeSchema).max(20),
      ),
      Action: z.literal('ModifyLoadBalancerAttributes'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyLoadBalancerAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyLoadBalancerAttributes',
    description:
      "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyLoadBalancerAttributes'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
