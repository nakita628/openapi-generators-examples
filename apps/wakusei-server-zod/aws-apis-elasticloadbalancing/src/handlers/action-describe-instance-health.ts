import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      LoadBalancerName: z.string(),
      Instances: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InstanceSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeInstanceHealth'),
      Version: z.literal('2012-06-01'),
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
    z.object({ Action: z.literal('DescribeInstanceHealth'), Version: z.literal('2012-06-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
