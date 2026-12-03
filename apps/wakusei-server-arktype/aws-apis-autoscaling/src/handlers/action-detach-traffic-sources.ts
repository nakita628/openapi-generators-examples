import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TrafficSources: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficSourceIdentifierSchema).array(),
      ),
      Action: type("'DetachTrafficSources'"),
      Version: type("'2011-01-01'"),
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
  .input(type({ Action: type("'DetachTrafficSources'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
