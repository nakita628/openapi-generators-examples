import { os } from '@orpc/server'
import { type } from 'arktype'
import { AsciiStringMaxLen255Schema } from '../components'

export const getActionDescribeLifecycleHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLifecycleHooks',
    description: 'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LifecycleHookNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AsciiStringMaxLen255Schema).array()).and(type('unknown[] <= 50')),
      ),
      Action: type("'DescribeLifecycleHooks'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLifecycleHooks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLifecycleHooks',
    description: 'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeLifecycleHooks'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
