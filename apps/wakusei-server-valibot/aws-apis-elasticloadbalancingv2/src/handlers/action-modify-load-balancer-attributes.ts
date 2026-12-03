import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerArn: v.string(),
      Attributes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LoadBalancerAttributeSchema),
        v.maxLength(20),
      ),
      Action: v.literal('ModifyLoadBalancerAttributes'),
      Version: v.literal('2015-12-01'),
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
    v.object({
      Action: v.literal('ModifyLoadBalancerAttributes'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
