import { os } from '@orpc/server'
import * as z from 'zod'
import { AsciiStringMaxLen255Schema } from '../components'

export const getActionDescribeLifecycleHooks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLifecycleHooks',
    description: 'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      LifecycleHookNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AsciiStringMaxLen255Schema).max(50),
        )
        .exactOptional(),
      Action: z.literal('DescribeLifecycleHooks'),
      Version: z.literal('2011-01-01'),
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
    z.object({ Action: z.literal('DescribeLifecycleHooks'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
