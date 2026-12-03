import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerName: v.string(),
      Instances: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstanceSchema),
        ),
      ),
      Action: v.literal('DescribeInstanceHealth'),
      Version: v.literal('2012-06-01'),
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
  .input(
    v.object({ Action: v.literal('DescribeInstanceHealth'), Version: v.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
