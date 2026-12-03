import { os } from '@orpc/server'
import * as v from 'valibot'
import { AsciiStringMaxLen255Schema } from '../components'

export const getActionDescribeLifecycleHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLifecycleHooks',
    description: 'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      LifecycleHookNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AsciiStringMaxLen255Schema),
          v.maxLength(50),
        ),
      ),
      Action: v.literal('DescribeLifecycleHooks'),
      Version: v.literal('2011-01-01'),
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
  .input(
    v.object({ Action: v.literal('DescribeLifecycleHooks'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
