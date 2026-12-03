import { os } from '@orpc/server'
import { type } from 'arktype'
import { InstanceSchema } from '../components'

export const getActionDescribeInstanceHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceHealth',
    description:
      'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      'Instances?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InstanceSchema).array(),
      ),
      Action: type("'DescribeInstanceHealth'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstanceHealth = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstanceHealth',
    description:
      'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeInstanceHealth'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
