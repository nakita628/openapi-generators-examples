import { os } from '@orpc/server'
import * as z from 'zod'
import { TrafficSourceIdentifierSchema } from '../components'

export const getActionDetachTrafficSources = os
  .route({
    method: 'GET',
    path: '/#Action=DetachTrafficSources',
    description:
      '<p>Detaches one or more traffic sources from the specified Auto Scaling group.</p> <p>When you detach a traffic source, it enters the <code>Removing</code> state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the traffic source using the <a>DescribeTrafficSources</a> API call. The instances continue to run.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      TrafficSources: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TrafficSourceIdentifierSchema),
      ),
      Action: z.literal('DetachTrafficSources'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachTrafficSources = os
  .route({
    method: 'POST',
    path: '/#Action=DetachTrafficSources',
    description:
      '<p>Detaches one or more traffic sources from the specified Auto Scaling group.</p> <p>When you detach a traffic source, it enters the <code>Removing</code> state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the traffic source using the <a>DescribeTrafficSources</a> API call. The instances continue to run.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DetachTrafficSources'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
