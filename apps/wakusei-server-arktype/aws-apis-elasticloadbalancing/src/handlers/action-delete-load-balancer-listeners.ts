import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessPointPortSchema } from '../components'

export const getActionDeleteLoadBalancerListeners = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancerListeners',
    description: 'Deletes the specified listeners from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      LoadBalancerPorts: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccessPointPortSchema).array(),
      ),
      Action: type("'DeleteLoadBalancerListeners'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLoadBalancerListeners = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLoadBalancerListeners',
    description: 'Deletes the specified listeners from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteLoadBalancerListeners'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
