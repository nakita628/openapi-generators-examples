import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      TrafficSources: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TrafficSourceIdentifierSchema),
      ),
      Action: v.literal('DetachTrafficSources'),
      Version: v.literal('2011-01-01'),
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
  .input(v.object({ Action: v.literal('DetachTrafficSources'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
