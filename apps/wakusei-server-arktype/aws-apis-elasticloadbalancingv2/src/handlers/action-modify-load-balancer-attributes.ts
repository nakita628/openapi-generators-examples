import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LoadBalancerArn: type('string'),
      Attributes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LoadBalancerAttributeSchema).array()).and(type('unknown[] <= 20')),
      ),
      Action: type("'ModifyLoadBalancerAttributes'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'ModifyLoadBalancerAttributes'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
